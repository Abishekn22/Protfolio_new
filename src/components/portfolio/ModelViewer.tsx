import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type Model = { name: string; url: string };

const DEFAULT_MODELS: Model[] = [
  {
    name: "Damaged Helmet",
    url: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/DamagedHelmet/glTF-Binary/DamagedHelmet.glb",
  },
  {
    name: "Astronaut",
    url: "https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/models/gltf/Astronaut.glb",
  },
  {
    name: "Avocado",
    url: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Avocado/glTF-Binary/Avocado.glb",
  },
];

export function ModelViewer({ models = DEFAULT_MODELS }: { models?: Model[] }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const loadRef = useRef<{
    scene: THREE.Scene;
    setModelUrl: (url: string) => void;
  } | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.5, 1.5, 3.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Environment for PBR reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    // Soft studio lighting
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 5, 3);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6cb6ff, 1.4);
    rim.position.set(-4, 2, -3);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xffd6a8, 0.6);
    fill.position.set(0, -3, 4);
    scene.add(fill);
    scene.add(new THREE.AmbientLight(0xffffff, 0.25));

    // Subtle ground glow disc
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(2, 64),
      new THREE.MeshBasicMaterial({
        color: 0x6cb6ff,
        transparent: true,
        opacity: 0.08,
      }),
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = -1.2;
    scene.add(disc);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.5;
    controls.maxDistance = 8;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controls.enablePan = false;

    const loader = new GLTFLoader();
    let current: THREE.Object3D | null = null;

    const fitToView = (obj: THREE.Object3D) => {
      const box = new THREE.Box3().setFromObject(obj);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2 / maxDim;
      obj.scale.setScalar(scale);
      obj.position.sub(center.multiplyScalar(scale));
      controls.target.set(0, 0, 0);
      controls.update();
    };

    const loadModel = (url: string) => {
      setLoading(true);
      setError(null);
      loader.load(
        url,
        (gltf) => {
          if (current) {
            scene.remove(current);
            current.traverse((c) => {
              if ((c as THREE.Mesh).geometry)
                (c as THREE.Mesh).geometry.dispose();
              const mat = (c as THREE.Mesh).material;
              if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
              else if (mat) (mat as THREE.Material).dispose();
            });
          }
          current = gltf.scene;
          fitToView(current);
          scene.add(current);
          setLoading(false);
        },
        undefined,
        (err) => {
          setError("Failed to load model");
          setLoading(false);
          console.error(err);
        },
      );
    };

    loadRef.current = { scene, setModelUrl: loadModel };
    loadModel(models[0].url);

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      controls.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode)
        renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadRef.current?.setModelUrl(models[active].url);
  }, [active, models]);

  return (
    <section id="viewer" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ion">
            <span className="font-mono">07</span>
            <span className="h-px w-10 bg-ion/40" />
            3D Model Viewer
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-cream sm:text-6xl">
            Bring your models to life.
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Drag to orbit · scroll to zoom. Drop a GLB / GLTF URL in to preview
            any asset with PBR lighting, environment reflections and smooth
            auto-rotation.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_18rem]">
          {/* Viewer canvas */}
          <div className="glass-card relative h-[28rem] overflow-hidden rounded-3xl sm:h-[34rem]">
            <div
              ref={mountRef}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            />
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-ion" />
                  Loading model…
                </div>
              </div>
            )}
            {error && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-destructive/20 px-4 py-1.5 text-xs text-destructive-foreground">
                {error}
              </div>
            )}
            <div className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/70 backdrop-blur-sm">
              Drag · Scroll · Auto-rotate
            </div>
          </div>

          {/* Model picker */}
          <div className="glass-card flex flex-col gap-2 rounded-3xl p-5">
            <div className="mb-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              Models
            </div>
            {models.map((m, i) => (
              <button
                key={m.url}
                onClick={() => setActive(i)}
                className={`group flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                  active === i
                    ? "border-ion/40 bg-white/[0.06] text-cream shadow-[0_0_30px_-10px_oklch(0.82_0.12_235/40%)]"
                    : "border-border bg-white/[0.02] text-cream/80 hover:bg-white/[0.04]"
                }`}
              >
                <span className="font-medium">{m.name}</span>
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    active === i ? "bg-ion shadow-[0_0_8px_oklch(0.82_0.12_235)]" : "bg-cream/20"
                  }`}
                />
              </button>
            ))}
            <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
              Want to view your own model? Pass a{" "}
              <code className="font-mono text-cream/80">.glb</code> or{" "}
              <code className="font-mono text-cream/80">.gltf</code> URL to{" "}
              <code className="font-mono text-cream/80">&lt;ModelViewer /&gt;</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
