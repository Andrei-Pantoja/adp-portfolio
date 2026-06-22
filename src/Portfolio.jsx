import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Github, Mail, Phone, MapPin, Download, ExternalLink, Menu, X,
  Code2, Database, Network, Wrench, Boxes, Award, Server, Router,
  Linkedin, ChevronRight, ArrowUpRight, Sparkles
} from "lucide-react";

/* ----------------------------------------------------------------
   DATA
-----------------------------------------------------------------*/

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  {
    category: "Programming Languages",
    icon: Code2,
    items: ["JavaScript", "TypeScript", "PHP", "Java", "Python", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    icon: Boxes,
    items: ["React Ecosystem", "Next.js", "Node.js", "Express", "Tailwind CSS", "Laravel"],
  },
  {
    category: "Databases",
    icon: Database,
    items: ["Firebase", "MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    category: "Networking",
    icon: Network,
    items: ["LAN/WAN Setup", "Router Config", "Switch Config", "Domain Management", "TCP/IP", "DNS / DHCP"],
  },
  {
    category: "Tools & Platforms",
    icon: Wrench,
    items: ["Git / GitHub", "VS Code", "Figma",  "Linux", "Windows Server", "Canva"],
  },
];

const PROJECTS = [
  {
    id: "mina",
    title: "Mina Oleshoppe",
    tag: "Web App",
    filterTags: ["fullstack", "react"],
    description:
      "Product catalog and customer inquiry platform built for a small retail business — built with React and Firebase, featuring real-time inventory, product search, and a streamlined inquiry-to-checkout flow.",
    stack: ["React", "Firebase", "HTML", "CSS"],
    github: "https://github.com/Andrei-Pantoja/mina-oleshoppe",
    live: "https://mina-oleshoppe.vercel.app/",
    accent: "from-blue-500 to-cyan-400",
  },
  {
    id: "tambayan",
    title: "Tambayan ng Tinig : Public Freedom Sentimens (Capstone Project)",
    tag: "Kiosk System",
    filterTags: ["fullstack", "systems"],
    description:
      "A kiosk-based public sentiment management system developed for Barangay Muzon South, allowing residents to submit feedback on local services through an on-site touch kiosk, with an admin dashboard for tracking and resolving concerns.",
    stack: ["Visual Studio 2008", ".NET 3.5", "MySQL"],
    github: "#",
    live: "#",
    accent: "from-violet-500 to-purple-400",
  },
];

const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "react", label: "React" },
  { id: "systems", label: "Systems / Kiosk" },
];

const EXPERIENCE = [
  {
    role: "IT Support Intern",
    org: "Magellan Solutions",
    period: "On-the-Job Training",
    points: [
      "Configured and maintained LAN infrastructure for office workstations",
      "Set up and troubleshot routers for stable network connectivity",
      "Configured network switches to support multi-department traffic",
      "Managed domain accounts, permissions, and access policies",
      "Diagnosed and resolved hardware, software, and connectivity issues",
    ],
  },
  {
    role: "E-Commerce Sales Assistant",
    org: "Mina Oleshoppe",
    period: "Work Experience",
    points: [
      "Coordinated online transactions and ensured smooth digital communication.",
      "Enhanced problem-solving and analytical skills by comparing product specifications and recommending options.",
      "Gained experience in coordinating in-store pickups and ensuring smooth transaction flow.",
    ],
  },
];

const CERTIFICATIONS = [
  { name: "AI Fluency Anthropic", issuer: "Anthropic", date: "2026", file: "/AI Fluency Anthropic - Pantoja.pdf" },
  { name: "Foundations of Prompt Engineering", issuer: "AWS", date: "2026", file: "/FPE Certificate AWS - Pantoja.pdf" },
  { name: "JavaScript Essentials 1", issuer: "Cisco", date: "2026", file: "/JavaScript Essentials 1.pdf" },
  { name: "SaaS Technical Fundamentals", issuer: "AWS", date: "2026", file: "/SaaS TF AWS - Pantoja.pdf" },
  { name: "HTML Essentials", issuer: "Cisco", date: "2026", file: "/HTML Essential.pdf" },
  { name: "Introduction to Cost Management for SaaS", issuer: "AWS", date: "2026", file: "/Intro to CS for SaaS AWS - Pantoja.pdf" },
  { name: "PostgreSQL Maintenance", issuer: "AWS", date: "2026", file: "/PostgreSQL Maintenance AWS - Pantoja.pdf" },
  { name: "SaaS Business Fundamentals", issuer: "AWS", date: "2026", file: "/SaaS BF AWS - Pantoja.pdf" },
];

function getPdfPreviewSrc(file) {
  return `${file}#toolbar=0&navpanes=0&scrollbar=0&page=1&zoom=page-width&view=FitH`;
}

const RESUME_URL = "/CV.pdf";

/* ----------------------------------------------------------------
   HOOKS
-----------------------------------------------------------------*/

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s cubic-bezier(.22,1,.36,1) ${delay}ms, transform 0.7s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ----------------------------------------------------------------
   BACKGROUND
-----------------------------------------------------------------*/

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#06060c]">
      <div className="absolute inset-0 opacity-[0.05]" style={{
        backgroundImage: "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
        backgroundSize: "44px 44px",
      }} />
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="blob blob-c" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#06060c]" />
      <style>{`
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.35;
        }
        .blob-a {
          width: 520px; height: 520px;
          top: -120px; left: -120px;
          background: radial-gradient(circle, #3b82f6, transparent 70%);
          animation: float-a 18s ease-in-out infinite;
        }
        .blob-b {
          width: 600px; height: 600px;
          top: 30%; right: -200px;
          background: radial-gradient(circle, #a855f7, transparent 70%);
          animation: float-b 22s ease-in-out infinite;
        }
        .blob-c {
          width: 460px; height: 460px;
          bottom: -160px; left: 30%;
          background: radial-gradient(circle, #6366f1, transparent 70%);
          animation: float-c 20s ease-in-out infinite;
        }
        @keyframes float-a {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(60px, 80px) scale(1.15); }
        }
        @keyframes float-b {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-70px, 40px) scale(1.1); }
        }
        @keyframes float-c {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(40px, -60px) scale(1.2); }
        }
      `}</style>
    </div>
  );
}

/* ----------------------------------------------------------------
   NAVBAR
-----------------------------------------------------------------*/

function Navbar({ active, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5">
        <div
          className={`flex items-center justify-between rounded-2xl px-5 py-3 border transition-all duration-500 ${
            scrolled
              ? "bg-white/[0.06] border-white/10 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              : "bg-transparent border-transparent"
          }`}
        >
          <button
            onClick={() => go("home")}
            className="flex items-center gap-2 group"
          >
            <span className="text-[15px] font-semibold tracking-tight text-white">
              ADP<span className="text-blue-400">.</span>
            </span>
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-white/40">
              Full-Stack Dev
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-300 ${
                  active === l.id
                    ? "text-white"
                    : "text-white/50 hover:text-white/85"
                }`}
              >
                {active === l.id && (
                  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/25 to-purple-500/25 border border-white/10" />
                )}
                <span className="relative">{l.label}</span>
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={RESUME_URL}
              download="CV.pdf"
              className="flex items-center gap-1.5 text-[13px] font-medium px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-[0_0_24px_rgba(99,102,241,0.4)] hover:shadow-[0_0_32px_rgba(99,102,241,0.6)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <Download size={14} /> Resume
            </a>
          </div>

          <button
            className="md:hidden text-white/80"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-2 rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl p-3 flex flex-col gap-1 animate-[fadeDown_0.3s_ease]">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active === l.id
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <style>{`
        @keyframes fadeDown { from { opacity:0; transform: translateY(-8px);} to {opacity:1; transform: translateY(0);} }
      `}</style>
    </header>
  );
}

/* ----------------------------------------------------------------
   SECTION: HERO
-----------------------------------------------------------------*/

function Hero({ onNavigate }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 px-5">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div>
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md text-[12px] text-white/60 mb-7"
            style={{ animation: "fadeUp 0.8s ease both" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Open to Junior Developer & IT Support roles
          </div>

          <h1
            className="text-[2.6rem] sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05] mb-6"
            style={{ animation: "fadeUp 0.8s 0.1s ease both" }}
          >
            Andrei D.{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                Pantoja
              </span>
            </span>
          </h1>

          <p
            className="text-lg sm:text-xl text-white/55 font-medium mb-8 max-w-xl"
            style={{ animation: "fadeUp 0.8s 0.2s ease both" }}
          >
            Full-Stack Developer{" "}
            <span className="text-white/30 mx-1">&amp;</span> IT Support
            Specialist — building reliable web applications and the
            infrastructure that keeps them running.
          </p>

          <div
            className="flex flex-wrap gap-3"
            style={{ animation: "fadeUp 0.8s 0.3s ease both" }}
          >
            <button
              onClick={() => onNavigate("projects")}
              className="group flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:shadow-[0_0_42px_rgba(99,102,241,0.55)] hover:-translate-y-0.5 transition-all duration-300"
            >
              View Projects
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="px-6 py-3 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-md text-white/80 text-sm font-semibold hover:bg-white/[0.08] hover:border-white/25 transition-all duration-300"
            >
              Get in Touch
            </button>
          </div>

          <div
            className="flex items-center gap-6 mt-10 text-white/40 text-sm"
            style={{ animation: "fadeUp 0.8s 0.4s ease both" }}
          >
            <span className="flex items-center gap-1.5"><MapPin size={14}/> Philippines</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>Fresh Graduate</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>Available Now</span>
          </div>
        </div>

        <div className="relative flex justify-center" style={{ animation: "fadeUp 0.9s 0.25s ease both" }}>
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-500/30 to-purple-500/30 blur-2xl" />
            <div className="relative w-full h-full rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img
                src="/1x1 FORMAL PIC.png"
                alt="Andrei D. Pantoja"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute bottom-4 inset-x-4 flex items-center justify-between px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-[11px] text-white/60">
                <span>status</span>
                <span className="text-emerald-400 font-medium">building ▮</span>
              </div>
            </div>
            <FloatBadge className="-top-4 -right-6" icon={Code2} label="React" delay="0s" />
            <FloatBadge className="top-1/2 -right-12" icon={Database} label="Firebase" delay="1.2s" />
            <FloatBadge className="-bottom-5 -left-8" icon={Network} label="Networking" delay="2.1s" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform: translateY(22px);} to { opacity:1; transform: translateY(0);} }
        @keyframes floaty { 0%,100% { transform: translateY(0px);} 50% { transform: translateY(-10px);} }
      `}</style>
    </section>
  );
}

function FloatBadge({ className, icon: Icon, label, delay }) {
  return (
    <div
      className={`absolute ${className} flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.07] backdrop-blur-xl text-[11px] font-medium text-white/80 shadow-lg`}
      style={{ animation: `floaty 5s ease-in-out infinite`, animationDelay: delay }}
    >
      <Icon size={13} className="text-blue-300" />
      {label}
    </div>
  );
}

/* ----------------------------------------------------------------
   SECTION: ABOUT
-----------------------------------------------------------------*/

function About() {
  const stats = [
    { value: "2+", label: "Featured Projects Shipped" },
    { value: "OJT", label: "Magellan Solutions Internship" },
    { value: "5", label: "Skill Domains Covered" },
  ];

  return (
    <section id="about" className="relative py-28 px-5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading eyebrow="About" title="Where development meets infrastructure" />
        </Reveal>

        <div className="grid md:grid-cols-[1.3fr_1fr] gap-10 mt-10">
          <Reveal delay={80}>
            <div className="space-y-5 text-white/65 text-[15px] leading-relaxed">
              <p>
                I'm Andrei, a fresh IT graduate who builds
                full-stack web applications and keeps the networks behind
                them running smoothly. My path started with hands-on IT
                support — wiring routers, configuring switches, and managing
                domains — before growing into full-stack development with
                React, Node.js, and modern databases.
              </p>
              <p>
                My academic background is from Colegio De San Gabriel
                Arcangel, where I earned my Bachelor of Science in
                Information Technology and graduated in June 2026.
              </p>
              <p>
                That dual background means I don't just write code; I
                understand the systems it runs on. I've shipped a
                Firebase-powered product catalog for a small business and a
                kiosk-based feedback system for a local government unit,
                handling everything from UI to database design to
                deployment.
              </p>
              <p>
                I'm looking for a junior developer, software engineer, web
                developer, or IT support role where I can keep building
                practical, reliable software while supporting the
                infrastructure it depends on.
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="grid grid-cols-1 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300"
                >
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                    {s.value}
                  </div>
                  <div className="text-[13px] text-white/50 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, sub }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-blue-300/80 text-[12px] font-semibold uppercase tracking-[0.2em] mb-3">
        <Sparkles size={13} />
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
        {title}
      </h2>
      {sub && <p className="text-white/50 mt-3 max-w-xl">{sub}</p>}
    </div>
  );
}

/* ----------------------------------------------------------------
   SECTION: SKILLS
-----------------------------------------------------------------*/

function Skills() {
  return (
    <section id="skills" className="relative py-28 px-5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools across the stack — and the network beneath it"
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {SKILLS.map((group, i) => (
            <Reveal key={group.category} delay={i * 90}>
              <div className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 overflow-hidden hover:border-white/20 transition-all duration-300 hover:-translate-y-1">
                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-500/10 to-purple-500/10 pointer-events-none" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
                    <group.icon size={18} className="text-blue-300" />
                  </div>
                  <h3 className="font-semibold text-white text-[15px]">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-[12px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-white/65 hover:text-white hover:border-white/25 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   SECTION: PROJECTS
-----------------------------------------------------------------*/

function Projects() {
  const [filter, setFilter] = useState("all");
  const filtered = PROJECTS.filter(
    (p) => filter === "all" || p.filterTags.includes(filter)
  );

  return (
    <section id="projects" className="relative py-28 px-5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Things I've built end-to-end"
            />
            <div className="flex items-center gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all duration-300 ${
                    filter === f.id
                      ? "bg-gradient-to-r from-blue-500/30 to-purple-500/30 border-white/25 text-white"
                      : "border-white/10 text-white/45 hover:text-white/80 hover:border-white/20"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <article className="group relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-7 overflow-hidden hover:border-white/20 transition-all duration-500 hover:-translate-y-1.5">
                <div className={`absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${p.accent} group-hover:opacity-35 transition-opacity duration-500`} />
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-white/40 px-2.5 py-1 rounded-full border border-white/10">
                      {p.tag}
                    </span>
                    {p.id === "mina" && (
                      <div className="flex gap-2">
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors"
                        >
                          <Github size={14} />
                        </a>
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noreferrer"
                          className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-white/55 text-[14px] leading-relaxed mb-5">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-white/60">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          {filtered.length === 0 && (
            <p className="text-white/40 text-sm">No projects match this filter yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   SECTION: EXPERIENCE
-----------------------------------------------------------------*/

function Experience() {
  return (
    <section id="experience" className="relative py-28 px-5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionHeading eyebrow="Experience" title="Hands-on with real infrastructure" />
        </Reveal>

        <div className="mt-12 relative">
          <div className="absolute left-[18px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-400/50 via-purple-400/30 to-transparent" />
          {EXPERIENCE.map((exp, idx) => (
            <Reveal key={exp.org} delay={idx * 100}>
              <div className="relative flex gap-6 pb-4">
                <div className="relative z-10 w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)] shrink-0">
                  <Server size={15} className="text-white" />
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 w-full hover:border-white/20 transition-colors duration-300">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                    <span className="text-[12px] text-white/40">{exp.period}</span>
                  </div>
                  <p className="text-blue-300/80 text-[13px] font-medium mb-4">{exp.org}</p>
                  <ul className="space-y-2">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-white/60 text-[14px]">
                        <ChevronRight size={14} className="text-purple-300 mt-0.5 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   SECTION: CERTIFICATIONS
-----------------------------------------------------------------*/

function Certifications() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  return (
    <section id="certifications" className="relative py-28 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 sm:p-7 text-white shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <Reveal>
            <div className="flex flex-col gap-3 mb-6 sm:mb-8">
              <p className="text-[11px] uppercase tracking-[0.35em] text-blue-300/80">// Certifications</p>
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Continuous learning, on record</h2>
                  <p className="mt-2 text-sm text-white/55 max-w-2xl">Click any certificate card to open a preview modal, then download the PDF or close it.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c.name} delay={i * 70}>
                <button
                  onClick={() => setSelected(c)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-left backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                >
                  <div className="border-b border-white/10 bg-black/20 p-4">
                    <div className="aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-white">
                      <iframe
                        title={c.name}
                        src={getPdfPreviewSrc(c.file)}
                        className="h-full w-full pointer-events-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-[15px] font-semibold uppercase leading-snug tracking-tight text-white">
                      {c.name}
                    </h3>
                    <div className="mt-4 flex items-center gap-2 text-[13px] text-blue-300/85">
                      <span className="text-lg leading-none">@</span>
                      <span className="font-medium">{c.issuer}</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="text-[11px] uppercase tracking-[0.24em] text-white/35">{c.date}</span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-300">Preview →</span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {selected && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-md" onClick={() => setSelected(null)}>
            <div
              className="w-full max-w-4xl rounded-[2rem] border border-white/10 bg-[#090a10] text-white shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="border-b border-white/10 px-5 py-4 text-[11px] uppercase tracking-[0.35em] text-white/40">
                // Certificate Preview
              </div>

              <div className="p-5 sm:p-6">
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white sm:aspect-[16/9] lg:aspect-[18/10]">
                    <iframe
                      title={selected.name}
                      src={getPdfPreviewSrc(selected.file)}
                      className="h-full w-full"
                    />
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-white/40">
                    @ {selected.issuer} • {selected.date}
                  </p>
                  <h3 className="mt-3 text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                    {selected.name}
                  </h3>
                </div>

                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={selected.file}
                    download
                    className="min-w-[220px] rounded-full border border-white/10 bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-4 text-center text-[13px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(99,102,241,0.3)] transition-transform hover:-translate-y-0.5"
                  >
                    Download PDF
                  </a>
                  <button
                    onClick={() => setSelected(null)}
                    className="min-w-[220px] rounded-full border border-white/15 bg-white/[0.03] px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-white/80 transition-transform hover:-translate-y-0.5 hover:bg-white/[0.08]"
                  >
                    Back to List
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   SECTION: CONTACT + RESUME
-----------------------------------------------------------------*/

function Contact() {
  return (
    <section id="contact" className="relative py-28 px-5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-10 sm:p-14 overflow-hidden">
            <div className="absolute -top-32 -left-32 w-72 h-72 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 w-72 h-72 rounded-full bg-purple-500/20 blur-3xl" />

            <div className="relative grid md:grid-cols-[1.2fr_1fr] gap-12">
              <div>
                <SectionHeading
                  eyebrow="Contact"
                  title="Let's build something reliable, together"
                  sub="Open to junior developer, software engineer, web developer, and IT support / system support roles."
                />

                <div className="flex flex-col gap-3 mt-8">
                  <a href="mailto:pantoja.andrei.d@gmail.com" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm">
                    <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center"><Mail size={15} /></span>
                    pantoja.andrei.d@gmail.com
                  </a>
                  <a href="tel:+639761470890" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm">
                    <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center"><Phone size={15} /></span>
                    +63 976 147 0890
                  </a>
                  <a href="https://github.com/Andrei-Pantoja" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm">
                    <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center"><Github size={15} /></span>
                    github.com/Andrei-Pantoja
                  </a>
                  <a href="https://www.linkedin.com/in/andrei-pantoja/" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm">
                    <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center"><Linkedin size={15} /></span>
                    linkedin.com/in/andrei-pantoja
                  </a>
                  <div className="flex items-center gap-3 text-white/50 text-sm">
                    <span className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center"><MapPin size={15} /></span>
                    Quezon City, Philippines
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 justify-center">
                <a
                  id="resume"
                  href={RESUME_URL}
                  download="CV.pdf"
                  className="flex items-center justify-between gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:shadow-[0_0_42px_rgba(99,102,241,0.55)] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <span className="flex items-center gap-2"><Download size={17} /> Download Resume</span>
                  <span className="text-[11px] font-normal text-white/70">PDF</span>
                </a>
                <a
                  href="mailto:pantoja.andrei.d@gmail.com"
                  className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl border border-white/15 bg-white/[0.03] text-white/80 font-semibold hover:bg-white/[0.08] hover:border-white/25 transition-all duration-300"
                >
                  <Mail size={16} /> Send a Message
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   FOOTER
-----------------------------------------------------------------*/

function Footer() {
  return (
    <footer className="relative px-5 py-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-white/35 text-[12px]">
        <span>© {new Date().getFullYear()} Andrei D. Pantoja</span>
        <span className="flex items-center gap-1.5"><Award size={13}/> Designed for clarity, speed, and reliability.</span>
      </div>
    </footer>
  );
}

/* ----------------------------------------------------------------
   ROOT
-----------------------------------------------------------------*/

export default function Portfolio() {
  const [active, setActive] = useState("home");

  const handleNavigate = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActive(id);
    }
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen text-white font-[Inter] selection:bg-purple-500/30">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');
        html { scroll-behavior: smooth; }
        h1, h2, h3 { font-family: 'Space Grotesk', sans-serif; }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
      `}</style>

      <AnimatedBackground />
      <Navbar active={active} onNavigate={handleNavigate} />

      <main>
        <Hero onNavigate={handleNavigate} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
