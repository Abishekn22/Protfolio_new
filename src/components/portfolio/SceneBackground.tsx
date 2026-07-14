import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Time-aware Earth + Sun background scene.
 *
 * - Earth sits low so it "rises" from the bottom of the viewport
 * - Auto-rotates on its axis
 * - Sun position is derived from the user's local time:
 *      6am -> east horizon, 12pm -> top, 6pm -> west horizon, night -> below
 * - As the page is scrolled the time advances ~6 hours, smoothly
 *   driving the sun across the sky (sunrise / sunset transitions)
 * - Faded from bottom via CSS mask so the canvas blends into the page
 * - Theme: adds .is-day class on <html> during daytime for a very subtle
 *   light tint of foreground/background
 */
export function SceneBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isLowPower =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches &&
      window.innerWidth < 768;

    // ---------- renderer / scene ----------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      4000,
    );
    camera.position.set(0, 0.4, 8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // ---------- starfield (visible at night) ----------
    const starCount = isLowPower ? 600 : 1800;
    const starGeo = new THREE.BufferGeometry();
    const sPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 600 + Math.random() * 400;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      sPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      sPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      sPos[i * 3 + 2] = r * Math.cos(phi);
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.4,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ---------- earth ----------
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const base = "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/";
    const earthMap = loader.load(base + "earth_atmos_2048.jpg");
    const earthNormal = loader.load(base + "earth_normal_2048.jpg");
    const earthSpec = loader.load(base + "earth_specular_2048.jpg");
    const earthLights = loader.load(base + "earth_lights_2048.png");
    earthMap.colorSpace = THREE.SRGBColorSpace;
    earthLights.colorSpace = THREE.SRGBColorSpace;

    const earthGeo = new THREE.SphereGeometry(2.2, 96, 96);
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthMap,
      normalMap: earthNormal,
      normalScale: new THREE.Vector2(0.85, 0.85),
      specularMap: earthSpec,
      specular: new THREE.Color(0x223344),
      shininess: 18,
      emissiveMap: earthLights,
      emissive: new THREE.Color(0xffaa55),
      emissiveIntensity: 0.0,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    // Push earth down so only the top arcs into the viewport
    earth.position.set(0, -2.6, 0);
    earth.rotation.z = 0.41; // axial tilt
    scene.add(earth);



    // ---------- sun ----------
    const sunGroup = new THREE.Group();
    scene.add(sunGroup);

    const sunCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0xfff1c8 }),
    );
    sunGroup.add(sunCore);

    // Sun glow (sprite)
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = glowCanvas.height = 256;
    const gctx = glowCanvas.getContext("2d")!;
    const grad = gctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, "rgba(255,236,180,1)");
    grad.addColorStop(0.25, "rgba(255,196,120,0.55)");
    grad.addColorStop(0.6, "rgba(255,140,80,0.15)");
    grad.addColorStop(1, "rgba(255,120,60,0)");
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    glowTex.colorSpace = THREE.SRGBColorSpace;
    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    glowSprite.scale.set(4.5, 4.5, 1);
    sunGroup.add(glowSprite);

    // Directional sunlight + soft ambient
    const sunLight = new THREE.DirectionalLight(0xfff0d4, 2.4);
    scene.add(sunLight);
    scene.add(new THREE.AmbientLight(0x1a2030, 0.45));

    // ---------- time -> sun position ----------
    const startDate = new Date();
    const startHours =
      startDate.getHours() + startDate.getMinutes() / 60; // 0..24

    // Sun moves along an arc anchored relative to earth's center
    // Hour 6 -> +X horizon, 12 -> +Y top, 18 -> -X horizon, 0/24 -> -Y below
    const SUN_RADIUS = 9;
    function placeSun(hour: number) {
      // map hour to angle: 6am -> 0 (east, +X), 12pm -> PI/2 (top, +Y),
      //                    6pm -> PI (west, -X), 0/24 -> 3PI/2 (below, -Y)
      const a = ((hour - 6) / 24) * Math.PI * 2;
      const x = Math.cos(a) * SUN_RADIUS;
      const y = Math.sin(a) * SUN_RADIUS + earth.position.y + 1.5;
      const z = -2.5;
      sunGroup.position.set(x, y, z);
      sunLight.position.set(x, y, z + 4);
      sunLight.target.position.copy(earth.position);
      sunLight.target.updateMatrixWorld();

      // Daylight intensity from sun elevation (sin of angle)
      const elev = Math.sin(a); // -1..1
      const day = THREE.MathUtils.clamp((elev + 0.15) / 1.0, 0, 1);
      sunLight.intensity = 0.4 + day * 2.2;
      const horizonness = 1 - Math.abs(elev);

      // Night lights on dark side
      earthMat.emissiveIntensity = (1 - day) * 0.9;

      // Sun color (golden near horizon, white at noon)
      const sunColor = new THREE.Color().setHSL(
        0.13 - horizonness * 0.07,
        0.9,
        0.7 + day * 0.15,
      );
      (sunCore.material as THREE.MeshBasicMaterial).color.copy(sunColor);

      // Stars fade in at night
      starMat.opacity = THREE.MathUtils.clamp(1 - day * 1.6, 0, 1);

      // Theme hint
      document.documentElement.classList.toggle("is-day", day > 0.45);
    }

    // ---------- scroll -> advance time ----------
    let scrollProgress = 0;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      scrollProgress = max > 0 ? window.scrollY / max : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // ---------- mouse parallax ----------
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let displayedHour = startHours;
    let raf = 0;

    let currentCameraZ = 8.0;
    let currentEarthY = -2.6;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const t = clock.getElapsedTime();

      // Smoothly interpolate scroll-driven camera zoom & Earth Y-position
      const targetCameraZ = 8.0 - scrollProgress * 4.8;
      const targetEarthY = -2.6 + scrollProgress * 1.35;

      currentCameraZ += (targetCameraZ - currentCameraZ) * 0.05;
      currentEarthY += (targetEarthY - currentEarthY) * 0.05;

      earth.position.y = currentEarthY;

      // Earth auto-rotation + extra scroll-driven cinematic rotation
      earth.rotation.y += dt * 0.04;
      earth.rotation.x = scrollProgress * 0.35;

      // Smooth parallax
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      camera.position.x = mouse.x * 0.4;
      camera.position.y = (0.4 + -mouse.y * 0.3) + scrollProgress * 0.4; // shift camera up slightly as we scroll
      camera.position.z = currentCameraZ;
      camera.lookAt(0, earth.position.y + 1.2 * (1.0 - scrollProgress * 0.4), 0);

      // Scroll-driven time advance: full page scroll = +8h of simulated time
      const targetHour = startHours + scrollProgress * 8;
      displayedHour += (targetHour - displayedHour) * 0.06;
      placeSun(displayedHour % 24);

      stars.rotation.y = t * 0.005;

      // Dynamically fade out the bottom of the Earth as it zooms in
      if (container) {
        const maskProgress = 16 + scrollProgress * 22; // fade starts higher as Earth zooms in
        const maskValue = `linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) ${maskProgress}%, rgba(0,0,0,1) ${maskProgress + 28}%)`;
        container.style.maskImage = maskValue;
        (container.style as any).WebkitMaskImage = maskValue;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      document.documentElement.classList.remove("is-day");
      earthGeo.dispose();
      earthMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      earthMap.dispose();
      earthNormal.dispose();
      earthSpec.dispose();
      earthLights.dispose();
      glowTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      {/* Nebula glow base */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-20"
        style={{ background: "var(--gradient-nebula)" }}
      />
      {/* Three.js canvas — faded from bottom via mask so earth rises out of viewport */}
      <div
        ref={containerRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          opacity: 0.78,
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 18%, rgba(0,0,0,1) 55%)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 18%, rgba(0,0,0,1) 55%)",
        }}
      />
      {/* Vignette */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, oklch(0.08 0.005 270 / 70%) 100%)",
        }}
      />
    </>
  );
}
