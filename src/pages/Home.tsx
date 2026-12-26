import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router";
import profilePhoto from "@/imports/0f80fef7-2f1f-4ecb-8abb-d819f4d6f755.JPG";
import { usePageMeta } from "../usePageMeta";

/* ─── Bilingual greeting (English ⇄ Sinhala) ──────────── */

const greetings = [
  { text: "Hello, I'm", lang: "en" },
  { text: "ආයුබෝවන්, මම", lang: "si" },
] as const;

/** Split into user-perceived characters so Sinhala vowel signs and
 *  conjuncts (e.g. "බෝ", "න්") are typed as whole letters, never broken. */
function graphemes(text: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: string }) => { segment: (t: string) => Iterable<{ segment: string }> } }).Segmenter;
  if (Seg) return Array.from(new Seg("si", { granularity: "grapheme" }).segment(text), (s) => s.segment);
  return Array.from(text);
}

function useBilingualGreeting(typeSpeed = 95, deleteSpeed = 45, hold = 2400) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");
  const chars = graphemes(greetings[index].text);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // No typing: show the whole greeting and simply alternate languages.
      setCount(chars.length);
      const t = setTimeout(() => { setIndex((i) => (i + 1) % greetings.length); }, hold + 1200);
      return () => clearTimeout(t);
    }
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (count < chars.length) t = setTimeout(() => setCount((c) => c + 1), typeSpeed);
      else setPhase("holding");
    } else if (phase === "holding") {
      t = setTimeout(() => setPhase("deleting"), hold);
    } else {
      if (count > 0) t = setTimeout(() => setCount((c) => c - 1), deleteSpeed);
      else t = setTimeout(() => { setIndex((i) => (i + 1) % greetings.length); setPhase("typing"); }, 350);
    }
    return () => clearTimeout(t);
  }, [count, phase, index, chars.length, typeSpeed, deleteSpeed, hold]);

  return { text: chars.slice(0, count).join(""), lang: greetings[index].lang, typing: phase !== "holding" };
}

/* ─── Hooks ─────────────────────────────────────────────── */

function useTypewriter(words: string[], speed = 76, pause = 2000) {
  const [display, setDisplay] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  const [wait, setWait] = useState(false);
  useEffect(() => {
    if (wait) return;
    const w = words[wi];
    const t = setTimeout(() => {
      if (!del) {
        setDisplay(w.slice(0, ci + 1));
        if (ci + 1 === w.length) { setWait(true); setTimeout(() => { setWait(false); setDel(true); }, pause); }
        else setCi(c => c + 1);
      } else {
        setDisplay(w.slice(0, ci - 1));
        if (ci - 1 === 0) { setDel(false); setWi(i => (i + 1) % words.length); setCi(0); }
        else setCi(c => c - 1);
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [ci, del, wi, words, speed, pause, wait]);
  return display;
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCounter(target: number, inView: boolean, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(ease * target));
      if (p < 1) requestAnimationFrame(step);
      else setVal(target);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);
  return val;
}

/* ─── Data ──────────────────────────────────────────────── */

const roles = ["UX / UI Designer", "Web Builder", "Brand Strategist"];

const marqueeItems = [
  "UX / UI Design", "Web Development", "Personal Branding",
  "Design Systems", "React & TypeScript", "Figma", "Visual Identity",
  "Prototyping", "Brand Strategy", "Next.js",
];

const stats = [
  { value: 3, suffix: "+", label: "Years Experience", detail: "Designing & building since 2021" },
  { value: 40, suffix: "+", label: "Projects Delivered", detail: "Across design, dev & branding" },
  { value: 20, suffix: "+", label: "Happy Clients", detail: "From Sri Lanka to globally" },
  { value: 100, suffix: "%", label: "Remote Ready", detail: "Working across time zones" },
];

const services = [
  {
    num: "01",
    title: "UX / UI Design",
    desc: "Interfaces that feel inevitable — grounded in research, clarity, and restraint.",
    tags: ["Figma", "Prototyping", "Design Systems"],
    color: "#8b5cf6",
  },
  {
    num: "02",
    title: "Web Build",
    desc: "Design shipped, not just delivered. React, TypeScript, and modern tooling.",
    tags: ["React", "Next.js", "TypeScript"],
    color: "#7c3aed",
  },
  {
    num: "03",
    title: "Personal Branding",
    desc: "Your identity made undeniable — visual and verbal, from mark to guidelines.",
    tags: ["Brand Identity", "Logo", "Strategy"],
    color: "#6d28d9",
  },
];

const featured = [
  { title: "FlowBoard", category: "UX / UI", year: "2025", color: "#8b5cf6" },
  { title: "Studio Ark", category: "Branding", year: "2024", color: "#7c3aed" },
  { title: "Pulse Health", category: "UX / UI", year: "2024", color: "#6d28d9" },
];

/* ─── Sub-components ─────────────────────────────────────── */

function Reveal({ children, delay = 0, y = 32 }: { children: React.ReactNode; delay?: number; y?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 0.8s cubic-bezier(.16,1,.3,1) ${delay}ms, transform 0.8s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function StatCard({ value, suffix, label, detail, inView }: { value: number; suffix: string; label: string; detail: string; inView: boolean }) {
  const count = useCounter(value, inView);
  return (
    <div style={{
      padding: "28px 24px",
      background: "rgba(139,92,246,0.04)",
      border: "1px solid rgba(139,92,246,0.1)",
      borderRadius: "20px",
      textAlign: "center",
      transition: "border-color 0.3s",
    }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(139,92,246,0.3)")}
      onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(139,92,246,0.1)")}
    >
      <div style={{
        fontFamily: "'Outfit', sans-serif",
        fontSize: "clamp(36px, 4vw, 52px)",
        fontWeight: 800,
        lineHeight: 1,
        background: "linear-gradient(130deg, #8b5cf6, #c4b5fd)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        letterSpacing: "-0.03em",
        marginBottom: "6px",
      }}>
        {count}{suffix}
      </div>
      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 600, color: "#f0eeff", marginBottom: "4px" }}>{label}</div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#6a6290", lineHeight: 1.4 }}>{detail}</div>
    </div>
  );
}

/* ─── Main page ──────────────────────────────────────────── */

export default function Home() {
  usePageMeta(
    "Nuwinda Lakshan — UX/UI Designer & Web Developer",
    "Nuwinda Lakshan is a UX/UI designer and web developer from Sri Lanka, crafting intuitive digital experiences, performant websites and personal brands.",
  );
  const typed = useTypewriter(roles);
  const greeting = useBilingualGreeting();
  const statsSection = useInView(0.2);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - r.left) / r.width - 0.5) * 24,
      y: ((e.clientY - r.top) / r.height - 0.5) * 12,
    });
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div style={{ overflowX: "hidden" }}>

      {/* ── HERO ─────────────────────────────────── */}
      <section
        ref={heroRef}
        style={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 28px 60px",
          position: "relative",
        }}
      >
        {/* Radial spotlight that follows mouse */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(600px circle at ${50 + mousePos.x * 0.6}% ${50 + mousePos.y * 0.6}%, rgba(139,92,246,0.1) 0%, transparent 70%)`,
          pointerEvents: "none",
          transition: "background 0.1s",
        }} />

        <div style={{
          maxWidth: "1100px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "72px",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }} className="hero-grid">

          {/* Left */}
          <div>
            {/* Badge */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(139,92,246,0.07)",
              border: "1px solid rgba(139,92,246,0.18)",
              borderRadius: "100px",
              padding: "6px 16px",
              marginBottom: "32px",
              animation: "fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.1s both",
            }}>
              <span style={{
                width: "7px", height: "7px", borderRadius: "50%",
                background: "#8b5cf6", boxShadow: "0 0 8px #8b5cf6",
                animation: "glowPulse 2s ease-in-out infinite",
                display: "inline-block", flexShrink: 0,
              }} />
              <span style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 500,
                color: "#a89ecf", letterSpacing: "0.08em", textTransform: "uppercase",
              }}>Available for freelance · {new Date().getFullYear()}</span>
            </div>

            <div
              className="hero-row greeting"
              style={{ animation: "fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.2s both" }}
            >
              <span className="sr-only">Hello, I'm — ආයුබෝවන්, මම</span>
              <span className="greeting__wave" aria-hidden="true">👋</span>
              <span
                className={`greeting__text greeting__text--${greeting.lang}`}
                lang={greeting.lang}
                aria-hidden="true"
              >
                {greeting.text}
                <span className={`greeting__caret${greeting.typing ? " is-typing" : ""}`} />
              </span>
              <span className="greeting__lang" aria-hidden="true">
                {greeting.lang === "si" ? "සිං" : "EN"}
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(52px, 7vw, 88px)",
              fontWeight: 800,
              lineHeight: 0.95,
              margin: "0",
              letterSpacing: "-0.04em",
              animation: "fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.3s both",
            }}>
              <span style={{ color: "#f0eeff", display: "block" }}>Nuwinda</span>
              <span style={{
                display: "block",
                background: "linear-gradient(130deg, #7c3aed 0%, #a78bfa 55%, #c4b5fd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>Lakshan</span>
            </h1>

            {/* Typewriter */}
            <div style={{
              height: "34px",
              display: "flex",
              alignItems: "center",
              marginTop: "20px",
              marginBottom: "24px",
              animation: "fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.4s both",
            }} className="hero-row">
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(15px, 1.8vw, 18px)", color: "#6a6290", marginRight: "8px" }}>—</span>
              <span style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "clamp(15px, 1.8vw, 18px)",
                fontWeight: 600,
                color: "#a78bfa",
                minWidth: "240px",
              }} className="hero-typed">
                {typed}
                <span style={{
                  display: "inline-block", width: "2px", height: "1em",
                  background: "#8b5cf6", marginLeft: "2px", verticalAlign: "middle",
                  animation: "blink 1s step-end infinite",
                }} />
              </span>
            </div>

            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(14px, 1.5vw, 16px)",
              fontWeight: 400,
              color: "#8f87b3",
              lineHeight: 1.75,
              margin: "0 0 36px",
              maxWidth: "500px",
              animation: "fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.5s both",
            }} className="hero-intro">
              I design intuitive digital experiences, build performant websites,
              and craft personal brands that make people stop scrolling.
              Based in Sri Lanka — working globally.
            </p>

            <div style={{
              display: "flex",
              gap: "14px",
              flexWrap: "wrap",
              animation: "fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.6s both",
            }} className="hero-row">
              <Link to="/projects" style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600,
                padding: "13px 30px", borderRadius: "100px", textDecoration: "none",
                background: "linear-gradient(130deg, #7c3aed, #8b5cf6)",
                color: "#fff", letterSpacing: "0.03em",
                boxShadow: "0 0 32px rgba(139,92,246,0.45), 0 0 80px rgba(139,92,246,0.15)",
                transition: "box-shadow 0.2s",
              }}>View My Work</Link>
              <Link to="/contact" style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600,
                padding: "13px 30px", borderRadius: "100px", textDecoration: "none",
                background: "rgba(139,92,246,0.06)",
                border: "1px solid rgba(139,92,246,0.2)",
                color: "#a78bfa", letterSpacing: "0.03em",
              }}>Hire Me</Link>
            </div>

            {/* Inline skill pills */}
            <div style={{
              display: "flex",
              gap: "8px",
              marginTop: "32px",
              flexWrap: "wrap",
              animation: "fadeSlideUp 0.9s cubic-bezier(.16,1,.3,1) 0.7s both",
            }} className="hero-row">
              {["Figma", "React", "TypeScript", "Branding", "Next.js"].map((t) => (
                <span key={t} style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "11.5px", fontWeight: 500,
                  color: "#9087bd",
                  background: "rgba(139,92,246,0.05)",
                  border: "1px solid rgba(139,92,246,0.1)",
                  borderRadius: "100px", padding: "4px 12px",
                }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Right: photo */}
          <div style={{
            position: "relative",
            flexShrink: 0,
            animation: "fadeIn 1.2s cubic-bezier(.16,1,.3,1) 0.4s both",
            transform: `perspective(1000px) rotateY(${-mousePos.x * 0.3}deg) rotateX(${mousePos.y * 0.2}deg)`,
            transition: "transform 0.15s ease",
          }} className="hero-photo">

            {/* Outer glow */}
            <div style={{
              position: "absolute",
              inset: "-32px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(139,92,246,0.32) 0%, transparent 68%)",
              filter: "blur(20px)",
              animation: "breathe 4s ease-in-out infinite",
            }} />
            {/* Spinning ring */}
            <div style={{
              position: "absolute",
              inset: "-5px",
              borderRadius: "50%",
              background: "conic-gradient(from 0deg, #8b5cf6, #6d28d9, #4c1d95, #7c3aed, #8b5cf6)",
              animation: "rotateBorder 10s linear infinite",
            }} />
            {/* Photo */}
            <img
              src={profilePhoto}
              alt="Nuwinda Lakshan"
              style={{
                position: "relative", zIndex: 1,
                width: "280px", height: "280px",
                borderRadius: "50%",
                objectFit: "cover",
                objectPosition: "center 8%",
                border: "4px solid #07070f",
                display: "block",
              }}
            />

            {/* Floating chips */}
            <div style={{ ...floatChip, top: "-8px", right: "-48px", animation: "floatA 5s ease-in-out infinite" }} className="hero-chip hero-chip-tr">
              <span style={{ color: "#8b5cf6", marginRight: "5px" }}>✦</span> UX / UI
            </div>
            <div style={{ ...floatChip, bottom: "24px", right: "-64px", animation: "floatB 6s ease-in-out infinite" }} className="hero-chip hero-chip-br">
              <span style={{ color: "#8b5cf6", marginRight: "5px" }}>◈</span> Web Build
            </div>
            <div style={{ ...floatChip, bottom: "0px", left: "-60px", animation: "floatA 7s ease-in-out infinite 1s" }} className="hero-chip hero-chip-bl">
              <span style={{ color: "#8b5cf6", marginRight: "5px" }}>◇</span> Branding
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          animation: "fadeSlideUp 1s cubic-bezier(.16,1,.3,1) 1.2s both",
        }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", letterSpacing: "0.2em", color: "#6a6290", textTransform: "uppercase" }}>Scroll</span>
          <div style={{
            width: "1px", height: "40px",
            background: "linear-gradient(to bottom, rgba(139,92,246,0.5), transparent)",
            animation: "scrollLine 2s ease-in-out infinite",
          }} />
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────────── */}
      <div style={{
        borderTop: "1px solid rgba(139,92,246,0.08)",
        borderBottom: "1px solid rgba(139,92,246,0.08)",
        padding: "18px 0",
        overflow: "hidden",
        position: "relative",
        background: "rgba(139,92,246,0.02)",
      }}>
        <div style={{ display: "flex", gap: "0", animation: "marquee 28s linear infinite", whiteSpace: "nowrap" }}>
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "20px",
              padding: "0 28px",
              fontFamily: "'Outfit', sans-serif",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: i % 2 === 0 ? "#8b5cf6" : "#6a6290",
            }}>
              {item}
              <span style={{ color: "rgba(139,92,246,0.3)", fontSize: "8px" }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ────────────────────────────────── */}
      <section style={{ padding: "100px 28px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }} ref={statsSection.ref}>
          <Reveal>
            <p style={sectionLabel}>By the numbers</p>
            <h2 style={{ ...sectionHeading, marginBottom: "48px" }}>
              Results that <span style={gradientText}>speak</span>
            </h2>
          </Reveal>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
          }}>
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <StatCard {...s} inView={statsSection.inView} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT STRIP ──────────────────────────── */}
      <section style={{
        padding: "0 28px 100px",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Reveal>
            <div style={{
              background: "rgba(139,92,246,0.04)",
              border: "1px solid rgba(139,92,246,0.12)",
              borderRadius: "24px",
              padding: "56px 52px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "56px",
              alignItems: "center",
            }} className="about-strip">
              <div>
                <p style={sectionLabel}>Who I am</p>
                <h2 style={{ ...sectionHeading, fontSize: "clamp(28px, 3.5vw, 44px)", marginBottom: "20px" }}>
                  The person behind<br />
                  <span style={gradientText}>the pixels</span>
                </h2>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
                  color: "#8f87b3", lineHeight: 1.75, margin: "0 0 28px",
                }}>
                  I'm a UX/UI designer and web builder from Sri Lanka who believes great
                  digital products sit at the intersection of empathy, clarity, and craft.
                  I work with founders, creatives, and growing brands to shape their digital
                  presence — from first pixel to final deploy.
                </p>
                <Link to="/about" style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600,
                  color: "#8b5cf6", textDecoration: "none", letterSpacing: "0.04em",
                }}>
                  Read my story
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
                </Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  { icon: "🎯", title: "Research-first", desc: "Every decision is backed by user insight, not guesswork." },
                  { icon: "⚡", title: "Fast iteration", desc: "I move from concept to working prototype in days, not weeks." },
                  { icon: "🌐", title: "Global mindset", desc: "Working across time zones with clients in Asia, Europe & the Americas." },
                ].map(({ icon, title, desc }) => (
                  <div key={title} style={{
                    display: "flex", gap: "14px", alignItems: "flex-start",
                    padding: "16px 18px",
                    background: "rgba(139,92,246,0.04)",
                    border: "1px solid rgba(139,92,246,0.08)",
                    borderRadius: "14px",
                  }}>
                    <span style={{ fontSize: "20px", flexShrink: 0, marginTop: "1px" }}>{icon}</span>
                    <div>
                      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 700, color: "#f0eeff", margin: "0 0 3px" }}>{title}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#8f87b3", margin: 0, lineHeight: 1.5 }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────── */}
      <section style={{ padding: "0 28px 100px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <p style={sectionLabel}>What I do</p>
                <h2 style={{ ...sectionHeading, fontSize: "clamp(28px, 3.5vw, 44px)" }}>
                  Three ways I can <span style={gradientText}>help</span>
                </h2>
              </div>
              <Link to="/services" style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600,
                color: "#8b5cf6", textDecoration: "none", letterSpacing: "0.04em",
                display: "flex", alignItems: "center", gap: "6px",
              }}>
                All services →
              </Link>
            </div>
          </Reveal>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
          }} className="services-grid">
            {services.map(({ num, title, desc, tags, color }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div
                  style={{
                    background: "rgba(139,92,246,0.035)",
                    border: "1px solid rgba(139,92,246,0.1)",
                    borderRadius: "20px",
                    padding: "36px 28px",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s, transform 0.25s",
                    cursor: "default",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${color}40`;
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(139,92,246,0.1)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  }}
                >
                  {/* Accent top line */}
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                    background: `linear-gradient(90deg, ${color}, transparent)`,
                  }} />

                  <div style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: "48px", fontWeight: 800,
                    background: `linear-gradient(130deg, ${color}35, ${color}08)`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    lineHeight: 1, marginBottom: "16px",
                  }}>{num}</div>

                  <h3 style={{
                    fontFamily: "'Outfit', sans-serif", fontSize: "22px", fontWeight: 700,
                    color: "#f0eeff", margin: "0 0 12px", letterSpacing: "-0.02em",
                  }}>{title}</h3>

                  <p style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: "13.5px",
                    color: "#8f87b3", margin: "0 0 24px", lineHeight: 1.65, flex: 1,
                  }}>{desc}</p>

                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {tags.map((t) => (
                      <span key={t} style={{
                        fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 500,
                        color: "#9087bd", background: "rgba(139,92,246,0.06)",
                        border: "1px solid rgba(139,92,246,0.1)",
                        borderRadius: "100px", padding: "3px 10px",
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED WORK ────────────────────────── */}
      <section style={{ padding: "0 28px 100px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "36px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <p style={sectionLabel}>Selected Work</p>
                <h2 style={{ ...sectionHeading, fontSize: "clamp(28px, 3.5vw, 44px)" }}>
                  Projects I'm <span style={gradientText}>proud of</span>
                </h2>
              </div>
              <Link to="/projects" style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600,
                color: "#8b5cf6", textDecoration: "none", letterSpacing: "0.04em",
              }}>
                View all projects →
              </Link>
            </div>
          </Reveal>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {featured.map(({ title, category, year, color }, i) => (
              <Reveal key={title} delay={i * 80}>
                <Link to="/projects" style={{ textDecoration: "none" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "24px 28px",
                      background: "rgba(139,92,246,0.03)",
                      border: "1px solid rgba(139,92,246,0.08)",
                      borderRadius: "16px",
                      transition: "border-color 0.2s, background 0.2s",
                      cursor: "pointer",
                      gap: "16px",
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = `${color}35`;
                      (e.currentTarget as HTMLDivElement).style.background = `${color}08`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(139,92,246,0.08)";
                      (e.currentTarget as HTMLDivElement).style.background = "rgba(139,92,246,0.03)";
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                      <div style={{
                        width: "44px", height: "44px", borderRadius: "12px",
                        background: `${color}15`, border: `1px solid ${color}25`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontFamily: "'Outfit', sans-serif", fontSize: "18px", fontWeight: 800,
                        color: color, flexShrink: 0,
                      }}>
                        {title[0]}
                      </div>
                      <div>
                        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "18px", fontWeight: 700, color: "#f0eeff", margin: "0 0 2px", letterSpacing: "-0.01em" }}>{title}</p>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#6a6290", margin: 0, letterSpacing: "0.05em" }}>{category}</p>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#6a6290" }}>{year}</span>
                      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section style={{ padding: "0 28px 100px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Reveal>
            <div style={{
              position: "relative",
              overflow: "hidden",
              background: "rgba(139,92,246,0.06)",
              border: "1px solid rgba(139,92,246,0.18)",
              borderRadius: "28px",
              padding: "80px 64px",
              textAlign: "center",
            }}>
              {/* BG orb */}
              <div style={{
                position: "absolute",
                top: "50%", left: "50%",
                transform: "translate(-50%, -50%)",
                width: "500px", height: "300px",
                background: "radial-gradient(ellipse, rgba(139,92,246,0.15) 0%, transparent 70%)",
                filter: "blur(40px)",
                pointerEvents: "none",
              }} />

              <p style={{ ...sectionLabel, textAlign: "center", marginBottom: "16px" }}>Ready?</p>
              <h2 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "clamp(32px, 4.5vw, 56px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#f0eeff",
                margin: "0 0 16px",
                position: "relative",
              }}>
                Let's build something<br />
                <span style={gradientText}>unforgettable</span>
              </h2>
              <p style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "16px",
                color: "#8f87b3", margin: "0 0 40px",
                lineHeight: 1.65, maxWidth: "440px", marginLeft: "auto", marginRight: "auto",
              }}>
                From a single landing page to a full brand system —
                I'm here to make it real.
              </p>
              <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
                <Link to="/contact" style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600,
                  padding: "14px 32px", borderRadius: "100px", textDecoration: "none",
                  background: "linear-gradient(130deg, #7c3aed, #8b5cf6)",
                  color: "#fff", letterSpacing: "0.03em",
                  boxShadow: "0 0 40px rgba(139,92,246,0.5), 0 0 100px rgba(139,92,246,0.15)",
                }}>
                  Start a Project
                </Link>
                <Link to="/services" style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600,
                  padding: "14px 32px", borderRadius: "100px", textDecoration: "none",
                  background: "rgba(139,92,246,0.07)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  color: "#a78bfa", letterSpacing: "0.03em",
                }}>
                  Explore Services
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 6px #8b5cf6; }
          50% { opacity: 0.35; box-shadow: 0 0 14px #8b5cf6; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes rotateBorder {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes breathe {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.08); }
        }
        @keyframes scrollLine {
          0% { opacity: 0; transform: scaleY(0); transform-origin: top; }
          50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
          100% { opacity: 0; transform: scaleY(1); transform-origin: bottom; }
        }
        @keyframes floatA {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes floatB {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(8px); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; text-align: center; }
          .hero-photo { order: -1; justify-self: center; width: fit-content; }
          .hero-photo img { width: 220px !important; height: 220px !important; }
          .hero-row { justify-content: center; }
          .hero-typed { min-width: 0 !important; }
          .hero-intro { margin-left: auto !important; margin-right: auto !important; }
          .services-grid { grid-template-columns: 1fr !important; }
          .about-strip { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 600px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .hero-chip { font-size: 11px !important; padding: 5px 10px !important; }
          .hero-chip-tr { right: -28px !important; }
          .hero-chip-br { right: -36px !important; }
          .hero-chip-bl { left: -36px !important; }
        }
      `}</style>
    </div>
  );
}

/* ─── Shared styles ─────────────────────────────────────── */

const sectionLabel: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "11.5px", fontWeight: 500,
  letterSpacing: "0.28em", color: "#8b5cf6",
  textTransform: "uppercase", margin: "0 0 10px",
};

const sectionHeading: React.CSSProperties = {
  fontFamily: "'Outfit', sans-serif",
  fontSize: "clamp(32px, 4vw, 52px)",
  fontWeight: 800,
  lineHeight: 1.0,
  letterSpacing: "-0.03em",
  color: "#f0eeff",
  margin: "0",
};

const gradientText: React.CSSProperties = {
  background: "linear-gradient(130deg, #7c3aed 0%, #a78bfa 55%, #c4b5fd 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const floatChip: React.CSSProperties = {
  position: "absolute",
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "11.5px",
  fontWeight: 600,
  color: "#a89ecf",
  background: "rgba(7,7,15,0.85)",
  border: "1px solid rgba(139,92,246,0.25)",
  borderRadius: "100px",
  padding: "6px 14px",
  backdropFilter: "blur(12px)",
  whiteSpace: "nowrap",
  letterSpacing: "0.04em",
};
