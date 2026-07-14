import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, useMemo, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Phone,
  Code2,
  Cpu,
  Layers,
  Workflow,
  Sparkles,
  Globe,
  Smartphone,
  Bot,
  Zap,
  GraduationCap,
  Download,
} from "lucide-react";
import { SceneBackground } from "@/components/portfolio/SceneBackground";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { Cursor } from "@/components/portfolio/Cursor";
import avatarImg from "@/assets/avatar.png";
import video1 from "@/assets/video1.mp4";

gsap.registerPlugin(ScrollTrigger);
if (typeof window !== "undefined") {
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abishek Nookathoti — AI Full Stack & Agentic AI Engineer" },
      {
        name: "description",
        content:
          "AI Full Stack Developer with 4+ years building agentic AI systems, multi-agent workflows, LangGraph orchestration, RAG, and production-grade web & mobile apps.",
      },
      {
        property: "og:title",
        content: "Abishek Nookathoti — AI Full Stack & Agentic AI Engineer",
      },
      {
        property: "og:description",
        content:
          "Agentic AI · LangGraph · LangChain · FastAPI · React · Node.js · AWS",
      },
    ],
  }),
  component: Portfolio,
});

/* ------------------------------- Data ------------------------------- */

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Stack" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

const STATS = [
  { value: 4, suffix: "+", label: "Years building" },
  { value: 25, suffix: "+", label: "Production systems" },
  { value: 12, suffix: "+", label: "AI agents shipped" },
  { value: 5, suffix: "", label: "Companies served" },
];

const TECH = [
  "Python",
  "LangGraph",
  "LangChain",
  "FastAPI",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "React Native",
  "OpenAI",
  "Claude",
  "Gemini",
  "Pinecone",
  "PostgreSQL",
  "AWS",
  "Docker",
];

const PROJECTS = [
  {
    title: "AI YouTube Video Generation Platform",
    description:
      "Autonomous multi-agent system that writes, optimizes, moderates and publishes YouTube videos end-to-end. LangGraph orchestrates script generation, SEO, metadata and publishing pipelines.",
    tech: ["LangGraph", "Python", "FastAPI", "OpenAI", "AWS"],
    href: "#",
    repo: "https://github.com/abishek-dev910p92",
    accent: "Agentic AI",
  },
  {
    title: "AI Content Moderation System",
    description:
      "Production moderation pipelines for text, image and video using LLM-based classification, filtering and compliance workflows with human-in-the-loop review.",
    tech: ["LangChain", "Python", "Vector DB", "OpenAI"],
    href: "#",
    repo: "https://github.com/abishek-dev910p92",
    accent: "AI Systems",
  },
  {
    title: "LocalAI TV",
    description:
      "A complete AI-powered TV streaming application and backend ecosystem. Designed and developed the entire Android application alongside the orchestration backend to provide seamless local AI media workflows.",
    tech: ["Android", "Kotlin", "Node.js", "Express", "PostgreSQL"],
    href: "https://play.google.com/store/apps/details?id=com.localaitv.app&pcampaignid=web_share",
    repo: "#",
    accent: "Mobile & Backend",
  },
  {
    title: "Minitzgo — Quick Commerce Platform",
    description:
      "End-to-end quick-commerce ecosystem: customer, vendor, admin and delivery apps. Event-driven backend with real-time order tracking over WebSockets and Razorpay payments.",
    tech: ["Node.js", "React Native", "PostgreSQL", "Redis", "Docker"],
    href: "https://minitzgo.com",
    repo: "https://github.com/abishek-dev910p92/minitzgo-final",
    accent: "Full Stack",
  },
  {
    title: "MinitJam — Artist Management",
    description:
      "Mobile-first artist management platform with booking, scheduling and revenue analytics for indie creators.",
    tech: ["React Native", "Node.js", "MongoDB"],
    href: "#",
    repo: "https://github.com/abishek-dev910p92/minitjam2",
    accent: "Mobile",
  },
  {
    title: "Marketing Automation Platform",
    description:
      "Campaign automation with audience segmentation, scheduled workflows and analytics dashboards for digital marketing teams.",
    tech: ["Node.js", "React", "PostgreSQL"],
    href: "#",
    repo: "https://github.com/abishek-dev910p92/likea",
    accent: "Automation",
  },
];

const EXPERIENCE = [
  {
    role: "AI Full Stack Developer",
    company: "LocalAI TV",
    period: "Dec 2025 — Present",
    location: "Hyderabad",
    bullets: [
      "Designed agentic AI systems with LangGraph, LangChain and LLMs for autonomous content workflows.",
      "Built AI YouTube generation pipeline: scripting, SEO, metadata, moderation and publishing.",
      "Shipped RAG systems on embeddings + vector DBs across OpenAI, Claude, and Gemini.",
      "Owned AWS infra: EC2, S3, IAM, CloudWatch, Docker and CI/CD for production AI.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Yocketspinta Digital Marketing",
    period: "Oct 2024 — Jun 2025",
    location: "Hyderabad",
    bullets: [
      "Built scalable REST APIs in Node.js/Express and React analytics dashboards.",
      "Migrated legacy PHP monolith into modular microservices.",
      "Implemented Redis caching and DB optimization for high-traffic surfaces.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Minitzgo (Quick Commerce)",
    period: "Aug 2022 — Oct 2024",
    location: "Hyderabad",
    bullets: [
      "Architected platform from zero: backend, web admin and React Native apps.",
      "Real-time order tracking over WebSockets; event-driven order/inventory services.",
      "Integrated Razorpay, deployed via Docker + Nginx + PM2 with CI/CD.",
    ],
  },
  {
    role: "Software Engineer",
    company: "InnRoad",
    period: "Jan 2021 — May 2022",
    location: "Hyderabad",
    bullets: [
      "Hotel management dashboards in PHP, SQL and React.js.",
      "Optimized SQL for enterprise-scale datasets; contributed Node.js microservices.",
      "Supported Booking.com and Expedia partner integrations.",
    ],
  },
];

const SERVICES = [
  {
    icon: Bot,
    title: "Agentic AI Systems",
    body: "Multi-agent orchestration with LangGraph, tool-using agents, RAG pipelines and human-in-the-loop workflows.",
  },
  {
    icon: Globe,
    title: "Full Stack Web Apps",
    body: "Production React/Next.js frontends backed by FastAPI or Node.js, deployed on AWS with full CI/CD.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    body: "Cross-platform React Native apps with push, payments and offline-first sync built for App Store and Play.",
  },
  {
    icon: Workflow,
    title: "AI Automation",
    body: "Replace manual ops with autonomous LLM workflows: moderation, generation, classification, publishing.",
  },
  {
    icon: GraduationCap,
    title: "Training & Consulting",
    body: "Hands-on enablement for engineering teams moving into Agentic AI and modern LLM application design.",
  },
];

const SKILL_GROUPS = [
  {
    title: "Agentic AI",
    icon: Bot,
    items: ["LangGraph", "LangChain", "Multi-Agent", "RAG", "Function Calling"],
  },
  {
    title: "LLMs & ML",
    icon: Sparkles,
    items: ["OpenAI", "Claude", "Gemini", "Embeddings", "Pinecone", "ChromaDB"],
  },
  {
    title: "Backend",
    icon: Cpu,
    items: ["Python", "FastAPI", "Node.js", "Go", "REST", "GraphQL"],
  },
  {
    title: "Frontend & Mobile",
    icon: Layers,
    items: ["React", "Next.js", "TypeScript", "Tailwind", "React Native"],
  },
  {
    title: "Cloud & DevOps",
    icon: Code2,
    items: ["AWS", "Docker", "GitHub Actions", "Nginx", "PM2", "Linux"],
  },
];

/* ------------------------------- Live Status Hook ------------------------------- */

const useLiveStatus = () => {
  const [status, setStatus] = useState("Open for Opportunities");

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const seed = now.getDate() + now.getHours();
      const interviews = (seed % 4) + 1; // 1, 2, 3, or 4
      setStatus(`Open for Opportunities · ${interviews} interviews in progress · 0 offers in hand`);
    };

    updateStatus();
    const interval = setInterval(updateStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  return status;
};

/* ------------------------------- Booking Calendar ------------------------------- */

function InterviewCalendar({
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
}: {
  selectedDate: Date | null;
  setSelectedDate: (d: Date | null) => void;
  selectedTime: string | null;
  setSelectedTime: (t: string | null) => void;
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const blockedDates = useMemo(() => {
    const end = new Date(year, month + 1, 0);
    const blocked: string[] = [];
    const weekends: Date[] = [];

    for (let d = 1; d <= end.getDate(); d++) {
      const day = new Date(year, month, d);
      const dayOfWeek = day.getDay();

      if (dayOfWeek === 0 || dayOfWeek === 6) {
        weekends.push(day);
      } else {
        const hash = (d * 7 + month * 3) % 10;
        if (hash < 4) {
          blocked.push(`${year}-${month}-${d}`);
        }
      }
    }

    weekends.forEach((w, idx) => {
      if (idx % 2 === 1) {
        blocked.push(`${year}-${month}-${w.getDate()}`);
      }
    });

    return blocked;
  }, [year, month]);

  const daysInMonth = useMemo(() => {
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0);
    const startDay = start.getDay();

    const days = [];
    const prevPadding = startDay === 0 ? 6 : startDay - 1;
    for (let i = 0; i < prevPadding; i++) {
      days.push(null);
    }

    for (let d = 1; d <= end.getDate(); d++) {
      days.push(new Date(year, month, d));
    }
    return days;
  }, [year, month]);

  const timeSlots = ["10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "5:00 PM"];

  const handleDateSelect = (day: Date) => {
    const dStr = `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`;
    if (blockedDates.includes(dStr)) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (day < today) return;

    setSelectedDate(day);
    setSelectedTime(null);
  };

  const isSelected = (day: Date) => {
    if (!selectedDate) return false;
    return (
      day.getDate() === selectedDate.getDate() &&
      day.getMonth() === selectedDate.getMonth() &&
      day.getFullYear() === selectedDate.getFullYear()
    );
  };

  const isBlocked = (day: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (day < today) return true;

    const dStr = `${day.getFullYear()}-${day.getMonth()}-${day.getDate()}`;
    return blockedDates.includes(dStr);
  };

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className="rounded-2xl border border-border/60 bg-white/[0.02] p-4 text-xs">
      <div className="flex items-center justify-between mb-4">
        <span className="font-semibold text-cream">
          {monthNames[month]} {year}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
            className="glass flex h-6 w-6 items-center justify-center rounded-md hover:text-ion"
          >
            &lt;
          </button>
          <button
            type="button"
            onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
            className="glass flex h-6 w-6 items-center justify-center rounded-md hover:text-ion"
          >
            &gt;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center font-mono text-[9px] uppercase tracking-wider text-muted-foreground mb-2">
        <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {daysInMonth.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} />;

          const blocked = isBlocked(day);
          const selected = isSelected(day);

          return (
            <button
              key={`day-${day.getDate()}`}
              type="button"
              disabled={blocked}
              onClick={() => handleDateSelect(day)}
              className={`h-7 w-full rounded-lg transition-all flex items-center justify-center font-medium ${selected
                  ? "bg-ion text-background shadow-[0_0_12px_oklch(0.82_0.12_235/50%)]"
                  : blocked
                    ? "bg-destructive/10 text-destructive-foreground/30 line-through cursor-not-allowed border border-destructive/20"
                    : "bg-white/[0.03] text-cream hover:bg-white/[0.08]"
                }`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <div className="mt-4 border-t border-border/40 pt-4">
          <div className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground">
            Available Slots for {selectedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {timeSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedTime(slot)}
                className={`rounded-lg px-2.5 py-1 transition-all ${selectedTime === slot
                    ? "bg-cream text-background font-semibold"
                    : "bg-white/[0.04] text-cream/80 hover:bg-white/[0.08] border border-border/30"
                  }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------- Page ------------------------------- */

function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <SmoothScroll />
      <SceneBackground />
      <Cursor />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Services />
        <Skills />
        <Contact />
      </main>

      <ConnectNotch />
      <Footer />
    </div>
  );
}

/* ------------------------------ Navbar ------------------------------ */

function Navbar() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setIsOpen(false);
    if (id === "blog") {
      return; // Let standard link navigation run
    }
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <>
      {/* Desktop / Large Screens Navbar */}
      <nav
        className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 transition-all duration-500 hidden lg:block ${scrolled ? "top-3 scale-[0.98]" : "top-6"
          }`}
      >
        <div className="glass-strong flex items-center gap-1 rounded-full px-2 py-2 sm:gap-2 sm:px-3">
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "hero")}
            className="ml-2 mr-1 font-display text-sm font-semibold tracking-tight text-cream"
          >
            Abishek N<span className="text-ion">.</span>
          </a>
          <div className="mx-1 h-5 w-px bg-border" />
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.id === "blog" ? "/blog" : `#${link.id}`}
                    onClick={(e) => handleClick(e, link.id)}
                    className="relative inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-cream sm:text-sm"
                  >
                    {isActive && (
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            "linear-gradient(135deg, oklch(0.96 0.025 85 / 14%), oklch(0.82 0.12 235 / 14%))",
                          boxShadow:
                            "inset 0 1px 0 oklch(0.96 0.025 85 / 15%), 0 0 20px oklch(0.82 0.12 235 / 20%)",
                        }}
                      />
                    )}
                    <span
                      className={`relative ${isActive ? "text-cream" : ""}`}
                    >
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile / Small Screens Navbar */}
      <nav
        className={`fixed left-4 right-4 top-4 z-50 transition-all duration-500 lg:hidden ${scrolled ? "top-3" : "top-6"
          }`}
      >
        <div className="glass-strong flex items-center justify-between rounded-3xl px-5 py-3">
          <a
            href="#hero"
            onClick={(e) => handleClick(e, "hero")}
            className="font-display text-base font-bold tracking-tight text-cream"
          >
            Abishek N<span className="text-ion">.</span>
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative flex h-8 w-8 items-center justify-center rounded-full text-cream outline-none focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="relative flex h-5 w-5 flex-col items-center justify-between">
              <span
                className={`h-0.5 w-full bg-cream transition-all duration-300 transform origin-left ${isOpen ? "rotate-45 translate-y-0.5" : ""
                  }`}
              />
              <span
                className={`h-0.5 w-full bg-cream transition-all duration-200 ${isOpen ? "opacity-0" : ""
                  }`}
              />
              <span
                className={`h-0.5 w-full bg-cream transition-all duration-300 transform origin-left ${isOpen ? "-rotate-45 -translate-y-0.5" : ""
                  }`}
              />
            </div>
          </button>
        </div>

        {/* Cinematic Dropdown Menu */}
        <div
          className={`absolute left-0 right-0 top-16 mt-2 origin-top rounded-3xl border border-glass-border p-6 transition-all duration-500 ease-out-expo backdrop-blur-3xl bg-black/60 shadow-[0_20px_50px_rgba(0,0,0,0.8)] ${isOpen
            ? "scale-100 opacity-100 translate-y-0 pointer-events-auto"
            : "scale-95 opacity-0 -translate-y-4 pointer-events-none"
            }`}
        >
          {/* Animated subtle glow */}
          <div
            aria-hidden
            className="absolute -inset-px rounded-3xl opacity-30"
            style={{
              background:
                "radial-gradient(circle at 50% 0%, oklch(0.82 0.12 235 / 30%), transparent 70%)",
            }}
          />
          <ul className="relative z-10 flex flex-col gap-2">
            {NAV_LINKS.map((link, idx) => {
              const isActive = active === link.id;
              return (
                <li
                  key={link.id}
                  className="w-full"
                  style={{
                    transitionDelay: `${idx * 40}ms`,
                    transform: isOpen ? "none" : "translateY(10px)",
                    opacity: isOpen ? 1 : 0,
                    transitionProperty: "transform, opacity",
                    transitionDuration: "400ms",
                  }}
                >
                  <a
                    href={link.id === "blog" ? "/blog" : `#${link.id}`}
                    onClick={(e) => handleClick(e, link.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${isActive
                      ? "bg-white/[0.08] text-cream"
                      : "text-muted-foreground hover:bg-white/[0.03] hover:text-cream"
                      }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-ion shadow-[0_0_8px_oklch(0.82_0.12_235)]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}

function ConnectNotch() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onClick={() => setExpanded(!expanded)}
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 cursor-pointer transition-all duration-300"
    >
      <div
        className={`glass-strong flex items-center justify-center gap-2 rounded-full px-4 py-2.5 transition-all duration-300 ${expanded
          ? "shadow-[0_0_30px_rgba(130,182,255,0.15)] scale-105"
          : "hover:scale-105"
          }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ion opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ion" />
        </span>
        <span className="font-mono text-xs font-semibold tracking-wider text-cream">
          CONNECT
        </span>

        {/* Separator inside expanded state */}
        <div
          className={`h-4 w-px bg-border transition-all duration-300 ${expanded ? "mx-1 block" : "hidden"
            }`}
        />

        {/* WhatsApp Option */}
        <a
          href="https://wa.me/917032327702?text=Hi%20Abishek,%20I'd%20love%20to%20chat%20about%20a%20project!"
          target="_blank"
          rel="noreferrer"
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-cream transition-all duration-200 hover:bg-emerald-500/10 hover:text-emerald-400 ${expanded ? "opacity-100 scale-100" : "w-0 opacity-0 scale-90 pointer-events-none hidden"
            }`}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          WhatsApp
        </a>

        {/* Quick Chat Option */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const el = document.getElementById("contact");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-cream transition-all duration-200 hover:bg-ion/10 hover:text-ion ${expanded ? "opacity-100 scale-100" : "w-0 opacity-0 scale-90 pointer-events-none hidden"
            }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-ion" />
          Quick Chat
        </a>
      </div>
    </div>
  );
}

/* ------------------------------- Hero ------------------------------- */

function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [subIndex, setSubIndex] = useState(0);
  const [typed, setTyped] = useState("");

  const ROLES = [
    "Agentic AI Engineer",
    "Full Stack Developer",
    "LangGraph Architect",
    "RAG Systems Builder",
  ];

  useEffect(() => {
    if (!titleRef.current) return;
    const chars = titleRef.current.querySelectorAll("[data-char]");
    gsap.fromTo(
      chars,
      {
        y: 35,
        opacity: 0,
        filter: "blur(12px)",
        scale: 0.9,
      },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        duration: 1.4,
        ease: "power4.out",
        stagger: 0.035,
        delay: 0.25,
      },
    );
    gsap.fromTo(
      "[data-hero-fade]",
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "expo.out",
        stagger: 0.1,
        delay: 0.6,
      },
    );
  }, []);

  // Typing effect
  useEffect(() => {
    const target = ROLES[subIndex];
    let i = 0;
    let deleting = false;
    let hold = 0;
    const id = window.setInterval(() => {
      if (!deleting && i <= target.length) {
        setTyped(target.slice(0, i));
        i++;
        if (i > target.length) {
          hold = 0;
          deleting = true;
        }
      } else if (deleting) {
        hold++;
        if (hold > 12) {
          i--;
          setTyped(target.slice(0, Math.max(i, 0)));
          if (i <= 0) {
            window.clearInterval(id);
            setSubIndex((p) => (p + 1) % ROLES.length);
          }
        }
      }
    }, 60);
    return () => window.clearInterval(id);
  }, [subIndex]);

  const name = "Abishek Nookathoti";
  const liveStatus = useLiveStatus();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-6 pt-28 sm:px-10 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        {/* Left */}
        <div>
          <div
            data-hero-fade
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ion opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ion" />
            </span>
            {liveStatus}
          </div>

          <h1
            ref={titleRef}
            className="hero-name text-cream"
          >
            <span className="block whitespace-nowrap overflow-visible">
              {name.split(" ")[0].split("").map((c, i) => (
                <span
                  key={`f-${i}`}
                  data-char
                  className="inline-block will-change-transform"
                  style={{ opacity: 0 }}
                >
                  {c}
                </span>
              ))}
            </span>
            <span className="hero-name-shine block whitespace-nowrap overflow-visible">
              {name.split(" ")[1].split("").map((c, i) => (
                <span
                  key={`l-${i}`}
                  data-char
                  className="inline-block will-change-transform"
                  style={{ opacity: 0 }}
                >
                  {c}
                </span>
              ))}
            </span>
          </h1>

          <div
            data-hero-fade
            className="mt-6 flex items-center gap-3 font-mono text-sm text-muted-foreground sm:text-base"
          >
            <span className="text-ion">{">"}</span>
            <span className="text-cream">{typed}</span>
            <span className="inline-block h-4 w-[2px] animate-blink bg-cream" />
          </div>

          <p
            data-hero-fade
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I build autonomous AI systems and the production infrastructure
            around them — multi-agent workflows in LangGraph, RAG pipelines,
            and full-stack apps that ship to real users on day one.
          </p>

          <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
            <GlassButton
              href="#projects"
              variant="primary"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              View Projects
            </GlassButton>
            <GlassButton href="#contact" icon={<Mail className="h-4 w-4" />}>
              Contact Me
            </GlassButton>
            <GlassButton
              href="/Abishek_Nookathoti_Resume.pdf"
              download
              icon={<Download className="h-4 w-4" />}
            >
              Download Resume
            </GlassButton>
          </div>

          <div
            data-hero-fade
            className="mt-10 flex items-center gap-5 text-xs text-muted-foreground"
          >
            <a
              href="https://github.com/abishek-dev910p92"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cream"
            >
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/theabishek"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cream"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Hyderabad, IN
            </span>
          </div>
        </div>

        {/* Right — portrait */}
        <div data-hero-fade className="relative mx-auto lg:mx-0">
          <div className="relative animate-float">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-full opacity-70 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.82 0.12 235 / 35%) 0%, transparent 70%)",
              }}
            />
            <div className="glass-strong gradient-border animate-pulse-glow relative h-72 w-72 overflow-hidden rounded-full sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]">
              <img
                src={avatarImg}
                alt="Abishek Nookathoti portrait"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, oklch(0.96 0.025 85 / 18%) 0%, transparent 50%)",
                }}
              />
            </div>

            {/* Orbiting badges */}
            <FloatingChip
              className="absolute -left-6 top-10"
              icon={<Bot className="h-3.5 w-3.5 text-ion" />}
              text="LangGraph"
              delay={0}
            />
            <FloatingChip
              className="absolute -right-4 top-32"
              icon={<Sparkles className="h-3.5 w-3.5 text-ion" />}
              text="Agentic AI"
              delay={1.2}
            />
            <FloatingChip
              className="absolute bottom-8 -left-2"
              icon={<Zap className="h-3.5 w-3.5 text-ion" />}
              text="FastAPI"
              delay={2.4}
            />

          </div>
        </div>
      </div>

      <ScrollHint />
    </section>
  );
}

function FloatingChip({
  icon,
  text,
  className,
  delay = 0,
}: {
  icon: ReactNode;
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <div
      className={`glass animate-float inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-cream ${className ?? ""}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {icon}
      <span className="font-mono">{text}</span>
    </div>
  );
}


function ScrollHint() {
  return (
    <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:flex">
      <span>Scroll</span>
      <span className="h-8 w-px bg-gradient-to-b from-cream/50 to-transparent" />
    </div>
  );
}

/* ----------------------------- Buttons ----------------------------- */

function GlassButton({
  href,
  children,
  variant = "ghost",
  icon,
  onClick,
  download,
}: {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  download?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(el, {
        x: x * 0.25,
        y: y * 0.35,
        duration: 0.5,
        ease: "expo.out",
      });
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const isPrimary = variant === "primary";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href?.startsWith("#")) {
      e.preventDefault();
      const id = href.slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
    onClick?.(e);
  };

  return (
    <a
      ref={ref}
      href={href ?? "#"}
      download={download}
      onClick={handleClick}
      className={`magnetic group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors ${isPrimary
        ? "bg-cream text-background hover:bg-pearl"
        : "glass text-cream hover:bg-white/[0.08]"
        }`}
      style={
        isPrimary
          ? { boxShadow: "0 10px 40px -10px oklch(0.96 0.025 85 / 35%)" }
          : undefined
      }
    >
      {children}
      {icon && (
        <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </a>
  );
}

/* ------------------------------ About ------------------------------- */

function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [aspectRatio, setAspectRatio] = useState<string>("aspect-[9/16]");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      const width = video.videoWidth;
      const height = video.videoHeight;
      if (width && height) {
        if (width > height) {
          setAspectRatio("aspect-video");
        } else if (height > width) {
          setAspectRatio("aspect-[9/16]");
        } else {
          setAspectRatio("aspect-square");
        }
      }
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const track = trackRef.current;
    const tween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth + 120),
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${track.scrollWidth - window.innerWidth + 120}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative h-screen overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24">
        <SectionLabel index="01" title="About" />
      </div>

      <div className="mt-8 overflow-hidden sm:mt-12 lg:mt-16">
        <div
          ref={trackRef}
          className="flex flex-row gap-6 px-6 sm:px-10 lg:gap-8 lg:px-16 lg:pr-32"
        >
          <div className="w-[85vw] sm:w-[24rem] shrink-0 overflow-hidden relative flex flex-col justify-center">
            <div className={`relative w-full overflow-hidden rounded-3xl ${aspectRatio}`}>
              <video
                ref={videoRef}
                src={video1}
                poster={avatarImg}
                autoPlay
                muted
                playsInline
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <AboutCard className="w-[85vw] sm:w-[32rem] shrink-0">
            <div className="text-xs uppercase tracking-[0.25em] text-ion">
              Introduction
            </div>
            <h3 className="mt-4 text-2.5xl font-semibold tracking-tight text-cream sm:text-4xl leading-tight">
              4+ years turning ambitious AI ideas into production systems.
            </h3>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              I&apos;m Abishek — an AI Full Stack Developer based in Hyderabad. I
              build agentic AI products end-to-end: multi-agent orchestration,
              RAG, LLM integrations, plus the React and FastAPI infrastructure
              that holds it all together.
            </p>
          </AboutCard>

          <AboutCard className="w-[80vw] sm:w-[26rem] shrink-0">
            <div className="text-xs uppercase tracking-[0.25em] text-ion">
              By the numbers
            </div>
            <div className="mt-6 grid grid-cols-2 gap-6">
              {STATS.map((s) => (
                <Counter key={s.label} {...s} />
              ))}
            </div>
          </AboutCard>

          <AboutCard className="w-[80vw] sm:w-[26rem] shrink-0">
            <div className="text-xs uppercase tracking-[0.25em] text-ion">
              What I focus on
            </div>
            <ul className="mt-6 space-y-3 text-sm sm:text-base text-muted-foreground">
              {[
                "Agentic AI & multi-agent orchestration",
                "RAG pipelines and vector retrieval",
                "Production LLM apps with FastAPI / Node",
                "React, Next.js and React Native frontends",
                "Cloud-native deployment on AWS",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ion shadow-[0_0_8px_oklch(0.82_0.12_235/80%)]" />
                  <span className="text-cream/90">{t}</span>
                </li>
              ))}
            </ul>
          </AboutCard>

          <AboutCard className="w-[85vw] sm:w-[32rem] shrink-0">
            <div className="text-xs uppercase tracking-[0.25em] text-ion">
              Stack
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {TECH.map((t) => (
                <span
                  key={t}
                  className="glass rounded-full px-3 py-1.5 font-mono text-xs text-cream/90"
                >
                  {t}
                </span>
              ))}
            </div>
          </AboutCard>
        </div>
      </div>
    </section>
  );
}

function AboutCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse tilt
  useEffect(() => {
    if (!ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (py - 0.5) * -6;
      const ry = (px - 0.5) * 8;
      gsap.to(el, {
        rotateX: rx,
        rotateY: ry,
        duration: 0.6,
        ease: "expo.out",
        transformPerspective: 1000,
      });
    };
    const reset = () =>
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: "expo.out",
      });
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);

  // Entrance
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const anim = gsap.fromTo(
      el,
      { y: 60, opacity: 0, scale: 0.95, rotate: -1 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotate: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      },
    );
    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`glass-card rounded-3xl p-8 will-change-transform ${className ?? ""}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

function Counter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const node = ref.current;
    const obj = { v: 0 };
    const anim = gsap.to(obj, {
      v: value,
      duration: 1.8,
      ease: "expo.out",
      scrollTrigger: { trigger: node, start: "top 85%" },
      onUpdate: () => {
        node.textContent = Math.round(obj.v).toString() + suffix;
      },
    });
    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, [value, suffix]);

  return (
    <div>
      <div
        ref={ref}
        className="text-display text-4xl text-cream sm:text-5xl"
      >
        0{suffix}
      </div>
      <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

/* ---------------------------- Projects ----------------------------- */

function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const track = trackRef.current;
    const distance = track.scrollWidth - window.innerWidth + 120;
    const tween = gsap.to(track, {
      x: -distance,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${distance}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative h-screen overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24">
        <SectionLabel index="02" title="Selected Work" />
        <p className="mt-2 text-sm sm:text-base text-muted-foreground">
          A few projects that show how I think about agentic systems and
          production engineering.
        </p>
      </div>

      <div className="mt-8 overflow-hidden sm:mt-12 lg:mt-16">
        <div
          ref={trackRef}
          className="flex flex-row gap-6 px-6 sm:px-10 lg:gap-8 lg:px-16 lg:pr-32"
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      gsap.to(el, {
        rotateX: (py - 0.5) * -8,
        rotateY: (px - 0.5) * 10,
        duration: 0.5,
        ease: "expo.out",
        transformPerspective: 1200,
      });
    };
    const reset = () =>
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: "expo.out",
      });
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="glass-card group flex flex-col rounded-3xl p-6 sm:p-8 will-change-transform h-[25rem] sm:h-[28rem] w-[85vw] sm:w-[24rem] shrink-0"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.25em] text-ion">
          {project.accent}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          0{index + 1}
        </span>
      </div>

      <div
        aria-hidden
        className="relative mt-6 h-32 overflow-hidden rounded-2xl"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.04 270) 0%, oklch(0.18 0.06 240) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, oklch(0.82 0.12 235 / 40%) 0%, transparent 60%)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="font-display text-6xl font-bold text-cream/10">
            {String(index + 1).padStart(2, "0")}
          </div>
        </div>
      </div>

      <h3 className="mt-6 text-xl font-semibold tracking-tight text-cream sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-cream/80"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-3 pt-6">
        {project.repo && project.repo !== "#" && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-cream"
          >
            <Github className="h-3.5 w-3.5" /> Code
          </a>
        )}
        {project.href !== "#" && (
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-cream transition-colors hover:text-ion"
          >
            {project.href.includes("play.google.com") ? "Play Store" : "Live demo"}{" "}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

/* ---------------------------- Experience ---------------------------- */

function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-timeline-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.5,
          },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-timeline-item]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          },
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <SectionLabel index="03" title="Experience" />

        <div ref={ref} className="relative mt-16 pl-8 sm:pl-16">
          <div
            aria-hidden
            data-timeline-line
            className="absolute left-2 top-2 h-full w-px bg-gradient-to-b from-cream/40 via-ion/30 to-transparent sm:left-6"
          />
          <div className="space-y-12">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.role + exp.company}
                data-timeline-item
                className="relative"
              >
                <span
                  aria-hidden
                  className="absolute -left-[1.7rem] top-2 h-3 w-3 rounded-full bg-cream shadow-[0_0_16px_oklch(0.82_0.12_235/80%)] sm:-left-[3rem]"
                />
                <div className="glass-card rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-cream sm:text-2xl">
                        {exp.role}
                      </h3>
                      <div className="mt-1 text-sm text-ion">
                        {exp.company} · {exp.location}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cream/60" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Services ----------------------------- */

function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const track = trackRef.current;

    const tween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative h-screen overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex h-full"
        style={{ width: `${SERVICES.length * 100}vw` }}
      >
        {SERVICES.map((s, i) => (
          <ServicePanel
            key={s.title}
            {...s}
            index={i}
            total={SERVICES.length}
          />
        ))}
      </div>
    </section>
  );
}

function ServicePanel({
  icon: Icon,
  title,
  body,
  index,
  total,
}: {
  icon: typeof Bot;
  title: string;
  body: string;
  index: number;
  total: number;
}) {
  return (
    <div
      className="relative flex h-screen w-screen shrink-0 items-center justify-center px-6 sm:px-16"
      style={{ width: "100vw" }}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-5 sm:gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ion">
            <span className="font-mono">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
            <span className="h-px w-10 bg-ion/40" />
            Services
          </div>
          <div className="glass mt-4 sm:mt-6 inline-flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl">
            <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-ion" />
          </div>
          <h3
            className="mt-4 sm:mt-6 font-display font-bold tracking-tight text-cream"
            style={{ fontSize: "clamp(1.75rem, 5vw, 4.5rem)", lineHeight: 0.95 }}
          >
            {title}
          </h3>
        </div>

        <div className="glass-card relative rounded-3xl p-5 sm:p-8 lg:p-12">
          <div
            aria-hidden
            className="absolute -inset-px rounded-3xl opacity-60"
            style={{
              background:
                "conic-gradient(from 180deg at 50% 50%, oklch(0.82 0.12 235 / 50%), transparent, oklch(0.96 0.025 85 / 50%), transparent)",
              padding: "1px",
              WebkitMask:
                "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
          <p className="text-sm sm:text-lg leading-relaxed text-cream/85 lg:text-xl">
            {body}
          </p>
          <div className="mt-4 sm:mt-8 flex items-center gap-2">
            {Array.from({ length: total }).map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all ${i === index ? "w-10 bg-cream" : "w-4 bg-cream/20"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Drift hint on first panel */}
      {index === 0 && (
        <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-[9px] sm:text-[10px] uppercase tracking-[0.4em] text-muted-foreground/60">
          Scroll to advance →
        </div>
      )}
    </div>
  );
}

/* ------------------------------ Skills ------------------------------ */

function Skills() {
  return (
    <section id="skills" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <SectionLabel index="04" title="Stack" />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="grid gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title} className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="glass inline-flex h-9 w-9 items-center justify-center rounded-lg">
                    <g.icon className="h-4 w-4 text-ion" />
                  </div>
                  <h4 className="font-display text-base font-semibold tracking-tight text-cream">
                    {g.title}
                  </h4>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((i) => (
                    <span
                      key={i}
                      className="rounded-full border border-border bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-cream/85"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="relative mx-auto flex h-80 w-80 items-center justify-center sm:h-96 sm:w-96">
            {/* Orbits */}
            {[140, 100, 70].map((r, i) => (
              <div
                key={r}
                className="absolute rounded-full border border-border"
                style={{
                  width: r * 2,
                  height: r * 2,
                  borderColor: "oklch(0.96 0.025 85 / 10%)",
                }}
              />
            ))}
            {/* Core */}
            <div className="glass-strong gradient-border animate-pulse-glow relative flex h-28 w-28 items-center justify-center rounded-full">
              <Sparkles className="h-8 w-8 text-cream" />
            </div>
            {/* Orbiting particles */}
            {[
              { r: 70, d: 0, label: "AI" },
              { r: 100, d: 1.2, label: "RAG" },
              { r: 100, d: 2.4, label: "LG" },
              { r: 140, d: 0.5, label: "FA" },
              { r: 140, d: 1.8, label: "RN" },
              { r: 140, d: 3.0, label: "AWS" },
            ].map((o, i) => (
              <div
                key={i}
                className="absolute flex h-8 w-8 items-center justify-center rounded-full"
                style={{
                  // @ts-expect-error css var
                  "--orbit-r": `${o.r}px`,
                  animation: `orbit ${12 + i * 2}s linear infinite`,
                  animationDelay: `-${o.d}s`,
                }}
              >
                <div className="glass flex h-8 w-8 items-center justify-center rounded-full font-mono text-[10px] text-cream">
                  {o.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Contact ------------------------------ */

function Contact() {
  const [sent, setSent] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;
    const slot = selectedDate && selectedTime
      ? `[Requested Interview Slot: ${selectedDate.toLocaleDateString()} at ${selectedTime}]`
      : "";

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      (slot ? `Interview Slot: ${slot}\n` : "") +
      `\nMessage:\n${message}`
    );

    window.location.href = `mailto:abishekn222@gmail.com?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => {
      setSent(false);
      setSelectedDate(null);
      setSelectedTime(null);
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <SectionLabel index="05" title="Contact" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h3 className="text-display text-4xl text-cream sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="text-cream-gradient">inevitable.</span>
            </h3>
            <p className="mt-6 max-w-md text-muted-foreground">
              Available for agentic AI engagements, full-stack product work and
              advisory. Fastest response via email.
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <a
                href="mailto:abishekn222@gmail.com"
                className="group inline-flex items-center gap-3 text-cream transition-colors hover:text-ion"
              >
                <span className="glass inline-flex h-9 w-9 items-center justify-center rounded-lg">
                  <Mail className="h-4 w-4" />
                </span>
                abishekn222@gmail.com
              </a>
              <a
                href="tel:+917032327702"
                className="group flex items-center gap-3 text-cream transition-colors hover:text-ion"
              >
                <span className="glass inline-flex h-9 w-9 items-center justify-center rounded-lg">
                  <Phone className="h-4 w-4" />
                </span>
                +91 70323 27702
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <span className="glass inline-flex h-9 w-9 items-center justify-center rounded-lg">
                  <MapPin className="h-4 w-4 text-ion" />
                </span>
                Hyderabad, India
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <SocialLink
                href="https://github.com/abishek-dev910p92"
                icon={<Github className="h-4 w-4" />}
              />
              <SocialLink
                href="https://linkedin.com/in/theabishek"
                icon={<Linkedin className="h-4 w-4" />}
              />
              <SocialLink
                href="mailto:abishekn222@gmail.com"
                icon={<Mail className="h-4 w-4" />}
              />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="glass-card relative rounded-3xl p-8"
          >
            <div className="space-y-5">
              <Field id="name" label="Name" placeholder="Your name" />
              <Field
                id="email"
                label="Email"
                type="email"
                placeholder="you@domain.com"
              />
              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Book an Interview / Chat Slot (Optional)
                </label>
                <InterviewCalendar
                  selectedDate={selectedDate}
                  setSelectedDate={setSelectedDate}
                  selectedTime={selectedTime}
                  setSelectedTime={setSelectedTime}
                />
              </div>
              <Field
                id="message"
                label="Message"
                placeholder="Tell me about your project or interview agenda…"
                multiline
              />
              <button
                type="submit"
                className="magnetic group inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-background transition-all hover:bg-pearl"
                style={{
                  boxShadow:
                    "0 10px 40px -10px oklch(0.96 0.025 85 / 35%)",
                }}
              >
                {sent ? "Message sent ✓" : "Send message"}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  placeholder,
  type = "text",
  multiline,
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  multiline?: boolean;
}) {
  return (
    <div className="group">
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={id}
          rows={4}
          required
          placeholder={placeholder}
          className="w-full resize-none rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-cream placeholder:text-muted-foreground/60 outline-none transition-all focus:border-ion/40 focus:bg-white/[0.05] focus:shadow-[0_0_30px_-10px_oklch(0.82_0.12_235/40%)]"
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required
          placeholder={placeholder}
          className="w-full rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm text-cream placeholder:text-muted-foreground/60 outline-none transition-all focus:border-ion/40 focus:bg-white/[0.05] focus:shadow-[0_0_30px_-10px_oklch(0.82_0.12_235/40%)]"
        />
      )}
    </div>
  );
}

function SocialLink({ href, icon }: { href: string; icon: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-cream transition-all hover:text-ion hover:shadow-[0_0_20px_oklch(0.82_0.12_235/40%)]"
    >
      {icon}
    </a>
  );
}

/* ------------------------------ Footer ------------------------------ */

function Footer() {
  const toTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 border-t border-border/60 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row sm:px-10 lg:px-16">
        <div className="flex items-center gap-3 text-sm">
          <span className="font-display font-semibold text-cream">
            Abishek N<span className="text-ion">.</span>
          </span>
          <span className="text-muted-foreground">
            © {new Date().getFullYear()} Abishek Nookathoti
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <a
            href="https://github.com/abishek-dev910p92"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-cream"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/theabishek"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-cream"
          >
            LinkedIn
          </a>
          <a
            href="mailto:abishekn222@gmail.com"
            className="transition-colors hover:text-cream"
          >
            Email
          </a>
        </div>

        <button
          onClick={toTop}
          className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-cream transition-all hover:text-ion hover:shadow-[0_0_20px_oklch(0.82_0.12_235/40%)]"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}

/* --------------------------- Section label -------------------------- */

function SectionLabel({ index, title }: { index: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const anim = gsap.fromTo(
      ref.current.querySelectorAll("[data-reveal]"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      },
    );
    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, []);
  return (
    <div ref={ref} className="flex items-end justify-between gap-6">
      <div className="overflow-hidden">
        <div
          data-reveal
          className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-ion"
        >
          <span className="h-px w-8 bg-ion/60" />/ {index}
        </div>
        <h2
          data-reveal
          className="text-display text-cream"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4.5rem)" }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
