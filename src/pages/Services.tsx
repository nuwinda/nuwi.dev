import { Link } from "react-router";
import { usePageMeta } from "../usePageMeta";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-5-5L5 21" />
      </svg>
    ),
    title: "UX / UI Design",
    tagline: "Interfaces that feel inevitable",
    desc: "From discovery to high-fidelity prototypes, I design digital products that users understand instantly and come back to repeatedly. Every decision is grounded in research, hierarchy, and restraint.",
    deliverables: ["User Research & Personas", "Information Architecture", "Wireframes & Flows", "High-Fidelity Mockups", "Interactive Prototypes", "Design System Setup"],
    accent: "#8b5cf6",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    title: "Web Build",
    tagline: "Design shipped, not just delivered",
    desc: "I bridge the gap between design and production. Using React, TypeScript, and modern tooling, I build fast, accessible, and scalable websites that look exactly as designed — and perform even better.",
    deliverables: ["React / Next.js Development", "Responsive Layouts", "CMS Integration", "Performance Optimization", "Accessibility (WCAG)", "Deployment & Hosting"],
    accent: "#7c3aed",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Personal Branding",
    tagline: "Your identity, made undeniable",
    desc: "Your brand is the impression you leave before you speak. I help founders, creators, and professionals define their visual and verbal identity — so they're remembered, trusted, and chosen.",
    deliverables: ["Brand Strategy & Positioning", "Logo & Mark Design", "Color & Typography System", "Brand Guidelines", "Social Media Kit", "Pitch Deck Design"],
    accent: "#6d28d9",
  },
];

const process = [
  { step: "01", title: "Discover", desc: "Deep-dive into your goals, audience, and competitive landscape." },
  { step: "02", title: "Define", desc: "Shape the brief, set success metrics, and align on scope." },
  { step: "03", title: "Design", desc: "Iterate rapidly from concepts to refined, tested solutions." },
  { step: "04", title: "Deliver", desc: "Ship polished work with documentation and ongoing support." },
];

export default function Services() {
  usePageMeta(
    "Services — Nuwinda Lakshan",
    "UX/UI design, web development and personal branding services, from discovery to delivery.",
  );
  return (
    <section style={{ padding: "80px 28px 100px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "72px" }}>
          <p style={label}>What I Do</p>
          <h1 style={heading}>
            Services built for{" "}
            <span style={purple}>real results</span>
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(15px, 1.6vw, 17px)",
            color: "#8a82ad",
            margin: "20px 0 0",
            maxWidth: "520px",
            lineHeight: 1.7,
          }}>
            Three focused offerings, each crafted to move the needle —
            alone or combined into a full-stack creative partnership.
          </p>
        </div>

        {/* Service cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
            gap: "20px",
            marginBottom: "100px",
          }}
        >
          {services.map(({ icon, title, tagline, desc, deliverables, accent }) => (
            <div
              key={title}
              style={{
                background: "rgba(139,92,246,0.035)",
                border: "1px solid rgba(139,92,246,0.12)",
                borderRadius: "20px",
                padding: "36px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                transition: "border-color 0.2s, background 0.2s",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  background: `${accent}15`,
                  border: `1px solid ${accent}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: accent,
                }}
              >
                {icon}
              </div>
              <div>
                <h2 style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#f0eeff",
                  margin: "0 0 4px",
                  letterSpacing: "-0.02em",
                }}>
                  {title}
                </h2>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: accent,
                  margin: 0,
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                }}>
                  {tagline}
                </p>
              </div>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px",
                color: "#8a82ad",
                margin: 0,
                lineHeight: 1.7,
              }}>
                {desc}
              </p>
              <div
                style={{
                  borderTop: "1px solid rgba(139,92,246,0.1)",
                  paddingTop: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#6a6290",
                  margin: "0 0 4px",
                }}>
                  Deliverables
                </p>
                {deliverables.map((d) => (
                  <div key={d} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{
                      width: "4px", height: "4px", borderRadius: "50%",
                      background: accent, flexShrink: 0,
                    }} />
                    <span style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "13px",
                      color: "#7a6fa0",
                    }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Process */}
        <div style={{ marginBottom: "80px" }}>
          <p style={label}>My Process</p>
          <h2 style={{ ...heading, fontSize: "clamp(28px, 3.5vw, 44px)", marginBottom: "48px" }}>
            How I <span style={purple}>work</span>
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
          }}>
            {process.map(({ step, title, desc }) => (
              <div key={step} style={{
                background: "rgba(139,92,246,0.04)",
                border: "1px solid rgba(139,92,246,0.1)",
                borderRadius: "16px",
                padding: "28px 24px",
              }}>
                <div style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "40px",
                  fontWeight: 800,
                  background: "linear-gradient(130deg, rgba(139,92,246,0.3), rgba(139,92,246,0.06))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                  marginBottom: "12px",
                }}>{step}</div>
                <h3 style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#f0eeff",
                  margin: "0 0 8px",
                }}>{title}</h3>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: "#8a82ad",
                  margin: 0,
                  lineHeight: 1.6,
                }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{
          background: "rgba(139,92,246,0.06)",
          border: "1px solid rgba(139,92,246,0.15)",
          borderRadius: "24px",
          padding: "56px 48px",
          textAlign: "center",
        }}>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(28px, 3.5vw, 40px)",
            fontWeight: 800,
            color: "#f0eeff",
            letterSpacing: "-0.02em",
            margin: "0 0 14px",
          }}>
            Ready to build something <span style={purple}>great?</span>
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "16px",
            color: "#8a82ad",
            margin: "0 0 32px",
            lineHeight: 1.6,
          }}>
            Let's talk about your project — no pressure, no jargon.
          </p>
          <Link to="/contact" style={{ display: "inline-block",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            padding: "13px 32px",
            borderRadius: "100px",
            textDecoration: "none",
            background: "linear-gradient(130deg, #7c3aed, #8b5cf6)",
            color: "#fff",
            letterSpacing: "0.03em",
            boxShadow: "0 0 28px rgba(139,92,246,0.35)",
          }}>
            Start a Conversation
          </Link>
        </div>
      </div>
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
