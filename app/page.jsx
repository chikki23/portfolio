"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = ["about", "experience", "projects", "skills", "education", "contact"];

const SKILLS = {
  "Languages": ["Python", "Java", "C", "C++", "C#", "SQL", "JavaScript"],
  "AI / ML & LLM": ["TensorFlow", "Keras", "FAISS", "BM25", "FastEmbed", "RAG Pipelines", "Hybrid Search", "Prompt Engineering", "Transfer Learning", "scikit-learn", "OpenCV", "NumPy", "Pandas"],
  "Backend / APIs": ["FastAPI", "Flask", ".NET Core", "REST APIs", "Microservices", "RegEx", "JSON"],
  "Frontend": ["React", "TypeScript", "HTML", "CSS"],
  "DevOps / Tools": ["Git", "GitHub", "GitLab CI/CD", "NuGet", "Postman", "Unit Testing"],
  "Databases": ["PostgreSQL", "MySQL", "Vector DBs"],
  "Data & Viz": ["Power BI", "Tableau", "Microsoft Excel"],
  "CS Core": ["DSA", "OOP", "OS", "DBMS", "Computer Networks"],
};

const PROJECTS = [
  {
    title: "StudyAI",
    tag: "Flagship · Live",
    tagColor: "#a78bfa",
    desc: "LLM-powered course material QA system built on an Agentic RAG pipeline with hybrid semantic + lexical retrieval.",
    bullets: [
      "Hybrid FAISS (60%) + BM25 (40%) retrieval with MMR for diversified, high-relevance context selection",
      "Replaced PyTorch (~550MB) with FastEmbed (~150MB) — free-tier deployment with zero performance loss",
      "Full-stack: FastAPI backend · React/TypeScript frontend · PostgreSQL persistence",
    ],
    stack: ["Python", "FastAPI", "FAISS", "BM25", "FastEmbed", "React", "TypeScript", "PostgreSQL", "TailwindCSS"],
    github: "https://github.com/chikki23",
    demo: "https://studyai-companion.netlify.app/",
    accent: "#a78bfa",
  },
  {
    title: "DermaScan AI",
    tag: "Deep Learning",
    tagColor: "#34d399",
    desc: "Multi-class facial skin disease classification via transfer learning CNNs trained on real-world dermatological datasets.",
    bullets: [
      "91.13% test accuracy on real-world dermatology images",
      "HSV color-space enhancement + class balancing to handle severe data imbalance in medical imaging",
      "Fine-tuned pretrained CNN with custom classification head for robust multi-class generalization",
    ],
    stack: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy", "scikit-learn"],
    github: "https://github.com/chikki23",
    demo: null,
    accent: "#34d399",
  },
  {
    title: "GuardEscape AI",
    tag: "Game AI",
    tagColor: "#fb923c",
    desc: "Grid-based AI game with adaptive guard behaviors engineered via multi-heuristic pathfinding in Pygame.",
    bullets: [
      "Designed and tested 5+ heuristic functions — reduced average AI guard path length by 20%",
      "Adaptive behaviors: dynamic pursuit, patrol, and interception strategies per guard state",
      "Clean, maintainable architecture adhering to all coding standards and best practices",
    ],
    stack: ["Python", "Pygame"],
    github: "https://github.com/chikki23",
    demo: null,
    accent: "#fb923c",
  },
];

const EXPERIENCE = {
  role: "Summer Intern — Software Engineering",
  company: "Dell Technologies",
  location: "Hyderabad, India · On-Site",
  period: "May 2025 – Jul 2025",
  bullets: [
    { metric: "70%", text: "reduction in noisy Prisma API data via regex-based filtering, directly improving downstream accuracy" },
    { metric: "90%", text: "reduction in manual maintenance effort via a C# microservice for automated package updates through GitLab + NuGet APIs" },
    { metric: "↑ Eff.", text: "designed an automated vulnerability remediation workflow integrating GitLab REST APIs, NuGet API, and C# microservices" },
    { metric: "↗ UX", text: "analyzed Prisma + LLM workflows, identified inefficiencies, and proposed optimized API-driven pipeline redesigns" },
  ],
  stack: ["C#", ".NET Core", "GitLab API", "NuGet API", "Prisma", "RegEx", "REST APIs", "Microservices"],
};

const EDUCATION = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institute: "Kalinga Institute of Industrial Technology (KIIT)",
    location: "Bhubaneswar, Odisha",
    period: "2022 – 2026",
    score: "8.09 / 10",
    scoreLabel: "CGPA",
    highlight: true,
    emoji: "🎓",
  },
  {
    degree: "Class XII — Science (CBSE)",
    institute: "Mother International Madhupur Secondary School",
    location: "Madhupur, Jharkhand",
    period: "2020 – 2022",
    score: "78%",
    scoreLabel: "Percentage",
    highlight: false,
    emoji: "📘",
  },
  {
    degree: "Class X (ICSE)",
    institute: "Holy Child School",
    location: "Dumka, Jharkhand",
    period: "2010 – 2020",
    score: "85%",
    scoreLabel: "Percentage",
    highlight: false,
    emoji: "📗",
  },
];

const ACHIEVEMENTS = [
  {
    icon: "🏆",
    title: "HPCL Power Lab — Round 3",
    desc: "Only team from KIIT to advance to Round 3 of HP Power Lab by HPCL, showcasing innovative energy-sector problem solving.",
    color: "#fb923c",
  },
  {
    icon: "🔵",
    title: "Dell Campus Ambassador",
    desc: "Represented Dell Technologies at KIIT, engaged 500+ students, and drove brand outreach on LinkedIn.",
    color: "#a78bfa",
  },
  {
    icon: "🎨",
    title: "Graphic Design Lead · Kodewreck",
    desc: "Hosted 5+ events attracting 200+ students, driving significant participation growth for the tech society.",
    color: "#34d399",
  },
];

function Tag({ label, color }) {
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, letterSpacing: "0.06em",
      padding: "3px 9px", borderRadius: 4,
      background: color + "1a", color: color,
      textTransform: "uppercase", border: "1px solid " + color + "33",
      whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

function SkillPill({ label }) {
  return (
    <span style={{
      fontSize: 12.5, padding: "5px 11px", borderRadius: 20,
      background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
      color: "#94a3b8", whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

function MetricCard({ metric, text }) {
  return (
    <div style={{
      display: "flex", gap: 16, alignItems: "flex-start",
      padding: "16px 18px", borderRadius: 10,
      background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
    }}>
      <span style={{
        fontSize: 19, fontWeight: 700, color: "#a78bfa",
        minWidth: 52, fontFamily: "'DM Mono', monospace", lineHeight: 1.3, flexShrink: 0,
      }}>{metric}</span>
      <span style={{ fontSize: 13.5, color: "#94a3b8", lineHeight: 1.65 }}>{text}</span>
    </div>
  );
}

function ProjectCard({ p, index }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: 14, padding: "28px 28px 24px",
        background: hov ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.015)",
        border: hov ? "1px solid " + p.accent + "44" : "1px solid rgba(255,255,255,0.07)",
        transition: "all 0.25s ease",
        display: "flex", flexDirection: "column", gap: 16,
        position: "relative", overflow: "hidden",
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: hov ? p.accent : "transparent",
        transition: "background 0.25s ease", borderRadius: "14px 14px 0 0",
      }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.18)", letterSpacing: "0.1em" }}>0{index + 1}</span>
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "#f1f5f9" }}>{p.title}</h3>
          <Tag label={p.tag} color={p.tagColor} />
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {p.demo && (
            <a href={p.demo} style={{
              fontSize: 12, color: p.accent, textDecoration: "none",
              padding: "4px 10px", borderRadius: 6, border: "1px solid " + p.accent + "44",
            }}>Live ↗</a>
          )}
          <a href={p.github} target="_blank" rel="noreferrer" style={{
            fontSize: 12, color: "#64748b", textDecoration: "none",
            padding: "4px 10px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.1)",
            transition: "color 0.2s",
          }}
            onMouseEnter={e => e.currentTarget.style.color = "#f1f5f9"}
            onMouseLeave={e => e.currentTarget.style.color = "#64748b"}
          >GitHub ↗</a>
        </div>
      </div>
      <p style={{ margin: 0, fontSize: 14, color: "#94a3b8", lineHeight: 1.7 }}>{p.desc}</p>
      <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 7 }}>
        {p.bullets.map((b, i) => (
          <li key={i} style={{ fontSize: 13.5, color: "#cbd5e1", lineHeight: 1.6 }}>{b}</li>
        ))}
      </ul>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 2 }}>
        {p.stack.map(s => (
          <span key={s} style={{
            fontSize: 11.5, padding: "3px 9px", borderRadius: 4,
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
            color: "#475569", fontFamily: "'DM Mono', monospace",
          }}>{s}</span>
        ))}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i]);
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(NAV_LINKS[i]); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id); setMenuOpen(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#09090b", color: "#f1f5f9", fontFamily: "'DM Sans', system-ui, sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
        *{box-sizing:border-box}
        ::selection{background:#a78bfa33;color:#f1f5f9}
        html{scroll-behavior:smooth}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:#09090b}
        ::-webkit-scrollbar-thumb{background:#1e1e22;border-radius:10px}
        .nl{background:none;border:none;cursor:pointer;font-size:13px;color:#475569;font-family:inherit;padding:5px 10px;border-radius:6px;transition:all .18s;letter-spacing:.02em}
        .nl:hover{color:#e2e8f0;background:rgba(255,255,255,.04)}
        .nl.act{color:#c4b5fd;background:rgba(167,139,250,.1)}
        .cta-p{display:inline-flex;align-items:center;gap:8px;padding:10px 22px;border-radius:8px;font-size:14px;font-weight:500;cursor:pointer;text-decoration:none;transition:all .2s;font-family:inherit;background:#a78bfa;color:#09090b;border:none}
        .cta-p:hover{background:#c4b5fd;transform:translateY(-1px)}
        .cta-s{display:inline-flex;align-items:center;gap:8px;padding:10px 22px;border-radius:8px;font-size:14px;font-weight:500;cursor:pointer;text-decoration:none;transition:all .2s;font-family:inherit;background:transparent;color:#64748b;border:1px solid rgba(255,255,255,.1)}
        .cta-s:hover{border-color:rgba(255,255,255,.22);color:#e2e8f0}
        .slabel{font-family:'DM Mono',monospace;font-size:11px;letter-spacing:.14em;color:#a78bfa;text-transform:uppercase;margin-bottom:8px;display:block}
        .stitle{font-size:clamp(24px,4vw,32px);font-weight:600;color:#f1f5f9;margin:0 0 8px;line-height:1.15}
        .ssub{font-size:14.5px;color:#475569;margin:0 0 40px}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .fu{opacity:0;animation:fadeUp .65s ease forwards}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
        .dpulse{animation:pulse 2s ease infinite}
        @media(max-width:680px){
          .dnav{display:none!important}
          .mmb{display:flex!important}
          .hbtns{flex-direction:column!important;align-items:flex-start!important}
          .tcol{grid-template-columns:1fr!important}
          .thrcol{grid-template-columns:1fr!important}
        }
        @media(min-width:681px){
          .mmb{display:none!important}
          .mnav{display:none!important}
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 24px",
        backdropFilter: scrolled ? "blur(18px) saturate(1.4)" : "none",
        background: scrolled ? "rgba(9,9,11,0.88)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "all 0.3s ease",
      }}>
        <div style={{ maxWidth: 920, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 62 }}>
          <button onClick={() => scrollTo("about")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Mono', monospace", fontSize: 14.5, color: "#f1f5f9", letterSpacing: "0.04em" }}>
            <span style={{ color: "#a78bfa" }}>{"<"}</span>Pragya<span style={{ color: "#475569" }}>.dev</span><span style={{ color: "#a78bfa" }}>{"/>"}</span>
          </button>
          <div className="dnav" style={{ display: "flex", gap: 2, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <button key={l} className={"nl" + (active === l ? " act" : "")} onClick={() => scrollTo(l)}>{l}</button>
            ))}
          </div>
          <button className="mmb" onClick={() => setMenuOpen(v => !v)}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", fontSize: 20, display: "none" }}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div className="mnav" style={{ background: "rgba(9,9,11,.97)", borderTop: "1px solid rgba(255,255,255,.05)", padding: "12px 20px 16px", display: "flex", flexDirection: "column", gap: 2 }}>
            {NAV_LINKS.map(l => (
              <button key={l} className="nl" onClick={() => scrollTo(l)} style={{ textAlign: "left", width: "100%", padding: "10px 12px" }}>{l}</button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "110px 24px 70px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto", width: "100%" }}>
          <div className="fu" style={{ animationDelay: "0.08s" }}>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 12.5, color: "#a78bfa", marginBottom: 22, letterSpacing: "0.1em" }}>Hello, I'm —</p>
          </div>
          <div className="fu" style={{ animationDelay: "0.18s" }}>
            <h1 style={{ fontSize: "clamp(44px, 9vw, 76px)", fontWeight: 700, margin: "0 0 2px", lineHeight: 1.06, letterSpacing: "-0.03em", color: "#f8fafc" }}>
              Pragya Singh
            </h1>
            <h2 style={{ fontSize: "clamp(18px, 3.5vw, 28px)", fontWeight: 300, margin: "0 0 26px", color: "#2d3748", letterSpacing: "-0.015em" }}>
              AI Systems · Backend Engineering · Full Stack
            </h2>
          </div>
          <div className="fu" style={{ animationDelay: "0.3s" }}>
            <p style={{ fontSize: "clamp(14.5px, 2vw, 16.5px)", color: "#64748b", lineHeight: 1.8, maxWidth: 560, marginBottom: 38 }}>
              B.Tech CSE @ <span style={{ color: "#94a3b8" }}>KIIT</span> · Intern @{" "}
              <span style={{ color: "#94a3b8" }}>Dell Technologies</span>. I build{" "}
              <span style={{ color: "#cbd5e1" }}>production-grade AI systems</span> — RAG pipelines,
              ML classifiers, API-driven microservices — with a focus on measurable impact and scalability.
            </p>
          </div>
          <div className="fu hbtns" style={{ animationDelay: "0.42s", display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="cta-p" onClick={() => scrollTo("projects")}>View Projects →</button>
            <button className="cta-s" onClick={() => scrollTo("experience")}>Experience</button>
            <a href="mailto:pragyaa.singhh.7@gmail.com" className="cta-s">Email Me</a>
            <a href="https://github.com/chikki23" target="_blank" rel="noreferrer" className="cta-s">GitHub ↗</a>
          </div>
          <div className="fu" style={{ animationDelay: "0.54s", marginTop: 52 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 18px", borderRadius: 100, background: "rgba(52,211,153,.07)", border: "1px solid rgba(52,211,153,.18)" }}>
              <span className="dpulse" style={{ width: 7, height: 7, borderRadius: "50%", background: "#34d399", display: "inline-block" }} />
              <span style={{ fontSize: 13, color: "#34d399" }}>Open to AI/ML & SWE internships · Remote friendly</span>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <span className="slabel">Experience</span>
          <h2 className="stitle">Where I've worked</h2>
          <p className="ssub">Real engineering, measurable outcomes</p>
          <div style={{ borderRadius: 16, padding: "32px 30px 28px", background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.07)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#a78bfa,#6366f1)", borderRadius: "16px 16px 0 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 19, fontWeight: 600, color: "#f1f5f9" }}>{EXPERIENCE.role}</h3>
                <p style={{ margin: "0 0 2px", fontSize: 15, color: "#a78bfa", fontWeight: 500 }}>{EXPERIENCE.company}</p>
                <p style={{ margin: 0, fontSize: 13, color: "#334155" }}>{EXPERIENCE.location}</p>
              </div>
              <span style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", color: "#475569", padding: "5px 13px", borderRadius: 6, border: "1px solid rgba(255,255,255,.07)", background: "rgba(255,255,255,.02)", height: "fit-content", whiteSpace: "nowrap" }}>{EXPERIENCE.period}</span>
            </div>
            <div className="tcol" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
              {EXPERIENCE.bullets.map((b, i) => <MetricCard key={i} {...b} />)}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {EXPERIENCE.stack.map(s => (
                <span key={s} style={{ fontSize: 12, padding: "4px 10px", borderRadius: 4, background: "rgba(167,139,250,.07)", border: "1px solid rgba(167,139,250,.18)", color: "#a78bfa", fontFamily: "'DM Mono', monospace" }}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <span className="slabel">Projects</span>
          <h2 className="stitle">Things I've built</h2>
          <p className="ssub">Production-oriented systems with measurable impact</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <span className="slabel">Skills</span>
          <h2 className="stitle">Tech stack</h2>
          <p className="ssub">Tools and technologies I work with</p>
          <div className="tcol" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat} style={{ padding: "20px 22px", borderRadius: 12, background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)" }}>
                <p style={{ margin: "0 0 14px", fontSize: 11, fontFamily: "'DM Mono', monospace", color: "#a78bfa", letterSpacing: "0.1em", textTransform: "uppercase" }}>{cat}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {items.map(s => <SkillPill key={s} label={s} />)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: "20px 24px", borderRadius: 12, background: "rgba(167,139,250,.05)", border: "1px solid rgba(167,139,250,.13)", display: "flex", alignItems: "flex-start", gap: 14 }}>
            <span style={{ fontSize: 18, marginTop: 1 }}>🔭</span>
            <div>
              <p style={{ margin: "0 0 5px", fontSize: 11, fontWeight: 600, color: "#a78bfa", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'DM Mono', monospace" }}>Currently Exploring</p>
              <p style={{ margin: 0, fontSize: 13.5, color: "#64748b", lineHeight: 1.7 }}>Advanced LLM orchestration · Scalable RAG infrastructure · Agentic multi-step reasoning · Production ML deployment optimization · System Design</p>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto" }}>
          <span className="slabel">Education</span>
          <h2 className="stitle">Academic background</h2>
          <p className="ssub">Building a strong CS foundation</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
            {EDUCATION.map((e, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
                padding: "22px 26px", borderRadius: 13,
                background: e.highlight ? "rgba(167,139,250,.06)" : "rgba(255,255,255,.02)",
                border: e.highlight ? "1px solid rgba(167,139,250,.2)" : "1px solid rgba(255,255,255,.06)",
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                    background: e.highlight ? "rgba(167,139,250,.15)" : "rgba(255,255,255,.04)",
                    border: e.highlight ? "1px solid rgba(167,139,250,.25)" : "1px solid rgba(255,255,255,.07)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                  }}>{e.emoji}</div>
                  <div>
                    <p style={{ margin: "0 0 3px", fontSize: 15, fontWeight: 600, color: e.highlight ? "#f1f5f9" : "#cbd5e1" }}>{e.degree}</p>
                    <p style={{ margin: "0 0 2px", fontSize: 13.5, color: e.highlight ? "#a78bfa" : "#64748b" }}>{e.institute}</p>
                    <p style={{ margin: 0, fontSize: 12.5, color: "#334155" }}>{e.location}</p>
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ margin: "0 0 3px", fontSize: e.highlight ? 20 : 17, fontWeight: 700, color: e.highlight ? "#a78bfa" : "#475569", fontFamily: "'DM Mono', monospace" }}>{e.score}</p>
                  <p style={{ margin: "0 0 2px", fontSize: 11, color: "#334155", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: "0.07em" }}>{e.scoreLabel}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#1e293b", fontFamily: "'DM Mono', monospace" }}>{e.period}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: "0.12em", color: "#334155", textTransform: "uppercase", marginBottom: 14 }}>Awards & Achievements</p>
            <div className="thrcol" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              {ACHIEVEMENTS.map((a, i) => (
                <div key={i} style={{ padding: "20px 20px 18px", borderRadius: 12, background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.07)", display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{a.icon}</span>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: a.color, lineHeight: 1.35 }}>{a.title}</p>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: "#64748b", lineHeight: 1.65 }}>{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "80px 24px 110px" }}>
        <div style={{ maxWidth: 920, margin: "0 auto", textAlign: "center" }}>
          <span className="slabel" style={{ textAlign: "center" }}>Contact</span>
          <h2 className="stitle" style={{ textAlign: "center" }}>Let's connect</h2>
          <p style={{ fontSize: 15, color: "#475569", margin: "0 auto 48px", maxWidth: 420, lineHeight: 1.75 }}>
            Open to AI/ML & SWE internship opportunities, referrals, and conversations about building scalable systems.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            {[
              { label: "GitHub", href: "https://github.com/chikki23", mono: "gh" },
              { label: "LinkedIn", href: "https://linkedin.com/in/pragya-singh-2k23", mono: "in" },
              { label: "Codeforces", href: "https://codeforces.com/profile/her_Pragya", mono: "cf" },
              { label: "Email", href: "mailto:pragyaa.singhh.7@gmail.com", mono: "@" },
              { label: "Resume", href: "https://drive.google.com/file/d/1yI2Mbc26us_632zbdD-kLc610nYBXIAO/view?usp=sharing", mono: "↓" },
            ].map(l => (
              <a key={l.label} href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "10px 18px", borderRadius: 8, fontSize: 13.5, textDecoration: "none", color: "#64748b", border: "1px solid rgba(255,255,255,.09)", background: "rgba(255,255,255,.02)", transition: "all .2s" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#f1f5f9"; e.currentTarget.style.borderColor = "rgba(255,255,255,.2)"; e.currentTarget.style.background = "rgba(255,255,255,.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "#64748b"; e.currentTarget.style.borderColor = "rgba(255,255,255,.09)"; e.currentTarget.style.background = "rgba(255,255,255,.02)"; }}
              >
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#a78bfa" }}>{l.mono}</span>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,.05)", padding: "18px 24px", textAlign: "center" }}>
        <p style={{ margin: 0, fontSize: 12, color: "#1e293b", fontFamily: "'DM Mono', monospace" }}>
          pragya.in · built by Pragya Singh · 2025
        </p>
      </div>
    </div>
  );
}
