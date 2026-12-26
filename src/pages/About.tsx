import profilePhoto from "@/imports/0f80fef7-2f1f-4ecb-8abb-d819f4d6f755.JPG";
import { Link } from "react-router";
import { usePageMeta } from "../usePageMeta";

const skills = [
  { category: "Design", items: ["Figma", "UI/UX Design", "Wireframing", "Prototyping", "Design Systems"] },
  { category: "Development", items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vite"] },
  { category: "Branding", items: ["Brand Identity", "Logo Design", "Visual Strategy", "Typography", "Color Theory"] },
  { category: "Tools", items: ["VS Code", "Notion", "Linear", "Framer", "Webflow"] },
];

const timeline = [
  { year: "2021", title: "Started UX Journey", desc: "Discovered a passion for human-centred design and began learning the craft." },
  { year: "2022", title: "First Freelance Clients", desc: "Delivered brand identities and UI designs for early-stage startups." },
  { year: "2023", title: "Expanded to Web Development", desc: "Bridged the gap between design and code, shipping full-stack web projects." },
  { year: "2024", title: "Personal Brand Platform", desc: "Launched Nuwi.dev to share knowledge, tools, and work with the community." },
  { year: "2025", title: "Going Full-Time Freelance", desc: "Serving clients globally across design, development, and brand strategy." },
];

export default function About() {
  usePageMeta(
    "About — Nuwinda Lakshan",
    "Meet Nuwinda Lakshan, a UX/UI designer and web builder from Sri Lanka: skills, tools and the journey so far.",
  );
  return (
    <section style={{ padding: "80px 28px 100px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "72px" }}>
          <p style={label}>About Me</p>
          <h1 style={heading}>
            The person behind{" "}
            <span style={purple}>the pixels</span>
          </h1>
        </div>

        {/* Bio + photo */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "72px",
            alignItems: "center",
            marginBottom: "100px",
          }}
          className="about-grid"
        >
          <div>
            <p style={body}>
              Hi — I'm <strong style={{ color: "#a78bfa", fontWeight: 600 }}>Nuwinda Lakshan</strong>,
              a UX/UI designer and web builder from Sri Lanka. I believe great
              digital products sit at the intersection of empathy, clarity, and craft.
            </p>
            <p style={{ ...body, marginTop: "20px" }}>
              I work with founders, creatives, and growing brands to shape their
              digital presence — from the first pixel to the final deploy. My process
              is rooted in listening, iterating fast, and sweating the details that
              most people skip.
            </p>
            <p style={{ ...body, marginTop: "20px" }}>
              When I'm not designing or building, I'm sharing what I learn on Nuwi.dev
              — my personal building platform for the community.
            </p>
            <div style={{ marginTop: "36px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <Link to="/contact" style={primaryBtn}>Work With Me</Link>
              <Link to="/services" style={ghostBtn}>My Services</Link>
            </div>
          </div>

          <div className="glass-photo">
            {/* Soft ambient glow */}
            <div className="glass-photo__glow" aria-hidden="true" />
            {/* Frosted glass panel, offset behind */}
            <div className="glass-photo__panel" aria-hidden="true" />
            {/* Photo with gradient border + travelling shimmer */}
            <div className="glass-photo__frame">
              <img
                src={profilePhoto}
                alt="Nuwinda Lakshan"
                className="glass-photo__img"
              />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div style={{ marginBottom: "100px" }}>
          <p style={label}>Skills & Tools</p>
          <h2 style={{ ...heading, fontSize: "clamp(28px, 3.5vw, 44px)", marginBottom: "48px" }}>
            What I <span style={purple}>work with</span>
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            {skills.map(({ category, items }) => (
              <div key={category} style={card}>
                <p style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "13px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#8b5cf6",
                  margin: "0 0 16px",
                }}>{category}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {items.map((item) => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{
                        width: "4px", height: "4px", borderRadius: "50%",
                        background: "#8b5cf6", flexShrink: 0,
                      }} />
                      <span style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "14px",
                        color: "#8c82b0",
                        fontWeight: 400,
                      }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <p style={label}>Journey</p>
          <h2 style={{ ...heading, fontSize: "clamp(28px, 3.5vw, 44px)", marginBottom: "48px" }}>
            How I got <span style={purple}>here</span>
          </h2>
          <div style={{ position: "relative", paddingLeft: "32px" }}>
            <div style={{
              position: "absolute",
              left: "0",
              top: "8px",
              bottom: "8px",
              width: "1px",
              background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.4), transparent)",
            }} />
            {timeline.map(({ year, title, desc }) => (
              <div key={year} style={{ marginBottom: "40px", position: "relative" }}>
                <div style={{
                  position: "absolute",
                  left: "-38px",
                  top: "6px",
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#8b5cf6",
                  boxShadow: "0 0 10px rgba(139,92,246,0.6)",
                }} />
                <span style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: "#8b5cf6",
                }}>{year}</span>
                <h3 style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#f0eeff",
                  margin: "4px 0 6px",
                  letterSpacing: "-0.01em",
                }}>{title}</h3>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  color: "#8a82ad",
                  margin: 0,
                  lineHeight: 1.6,
                  maxWidth: "560px",
                }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @property --shimmer-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes shimmerTravel {
          to { --shimmer-angle: 360deg; }
        }
        @keyframes panelDrift {
          0%, 100% { transform: translate(22px, 22px); }
          50% { transform: translate(28px, 16px); }
        }
        @keyframes glowBreathe {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.06); }
        }
        .glass-photo {
          position: relative;
          margin: 0 22px 22px 0;
        }
        .glass-photo__glow {
          position: absolute;
          inset: 8% 0 -6% 8%;
          border-radius: 40%;
          background: radial-gradient(circle at 60% 55%, rgba(139,92,246,0.45), transparent 65%);
          filter: blur(40px);
          animation: glowBreathe 8s ease-in-out infinite;
        }
        .glass-photo__panel {
          position: absolute;
          inset: 0;
          border-radius: 28px;
          background:
            linear-gradient(145deg, rgba(196,181,253,0.14), rgba(139,92,246,0.04) 55%, rgba(124,58,237,0.10));
          border: 1px solid rgba(196,181,253,0.18);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 30px 60px -30px rgba(0,0,0,0.6);
          animation: panelDrift 9s ease-in-out infinite;
        }
        .glass-photo__frame {
          position: relative;
          padding: 1.5px;
          border-radius: 26px;
          overflow: hidden;
          background:
            conic-gradient(from var(--shimmer-angle), transparent 0deg 300deg, rgba(237,233,254,0.95) 330deg, transparent 360deg),
            linear-gradient(140deg, rgba(167,139,250,0.7), rgba(109,40,217,0.35) 50%, rgba(196,181,253,0.6));
          animation: shimmerTravel 6s linear infinite;
          box-shadow: 0 24px 60px -20px rgba(76,29,149,0.6);
        }
        .glass-photo__img {
          display: block;
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          object-position: center 10%;
          border-radius: 24.5px;
          transition: transform 0.8s cubic-bezier(.16,1,.3,1);
        }
        .glass-photo:hover .glass-photo__img { transform: scale(1.03); }
        @media (prefers-reduced-motion: reduce) {
          .glass-photo__glow, .glass-photo__panel, .glass-photo__frame { animation: none; }
          .glass-photo__panel { transform: translate(22px, 22px); }
          .glass-photo__img { transition: none; }
        }
        @media (max-width: 760px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .about-grid > div:last-child { width: 100%; max-width: min(320px, calc(100% - 32px)); margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}

const label: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "12px",
  fontWeight: 500,
  letterSpacing: "0.28em",
  color: "#8b5cf6",
  textTransform: "uppercase",
  margin: "0 0 12px",
};

const heading: React.CSSProperties = {
  fontFamily: "'Outfit', sans-serif",
  fontSize: "clamp(36px, 5vw, 60px)",
  fontWeight: 800,
  lineHeight: 1.0,
  letterSpacing: "-0.03em",
  color: "#f0eeff",
  margin: "0",
};

const purple: React.CSSProperties = {
  background: "linear-gradient(130deg, #7c3aed 0%, #a78bfa 55%, #c4b5fd 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const body: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "clamp(15px, 1.6vw, 16px)",
  color: "#8a82ad",
  lineHeight: 1.75,
  margin: 0,
};

const card: React.CSSProperties = {
  background: "rgba(139,92,246,0.04)",
  border: "1px solid rgba(139,92,246,0.12)",
  borderRadius: "16px",
  padding: "24px",
};

const primaryBtn: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "14px",
  fontWeight: 600,
  padding: "11px 26px",
  borderRadius: "100px",
  textDecoration: "none",
  background: "linear-gradient(130deg, #7c3aed, #8b5cf6)",
  color: "#fff",
  letterSpacing: "0.03em",
  boxShadow: "0 0 24px rgba(139,92,246,0.3)",
};

const ghostBtn: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "14px",
  fontWeight: 600,
  padding: "11px 26px",
  borderRadius: "100px",
  textDecoration: "none",
  background: "rgba(139,92,246,0.07)",
  border: "1px solid rgba(139,92,246,0.2)",
  color: "#a78bfa",
  letterSpacing: "0.03em",
};
