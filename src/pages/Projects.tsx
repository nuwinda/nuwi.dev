import { useState } from "react";
import { Link } from "react-router";
import { usePageMeta } from "../usePageMeta";

const filters = ["All", "UX / UI", "Web Build", "Branding"];

const projects = [
  {
    title: "FlowBoard",
    category: "UX / UI",
    tags: ["Figma", "UX Research", "Design System"],
    desc: "End-to-end redesign of a project management SaaS. Reduced onboarding time by 40% through restructured information architecture.",
    year: "2025",
    color: "#8b5cf6",
  },
  {
    title: "Studio Ark",
    category: "Branding",
    tags: ["Brand Identity", "Logo", "Guidelines"],
    desc: "Visual identity for an architecture studio. Built around geometric precision, negative space, and a monochrome palette with a single warm accent.",
    year: "2024",
    color: "#7c3aed",
  },
  {
    title: "Pulse Health",
    category: "UX / UI",
    tags: ["Healthcare", "Mobile UI", "Prototyping"],
    desc: "Mobile-first health tracking app UI. Designed for accessibility with high-contrast interfaces and voice-first interaction patterns.",
    year: "2024",
    color: "#6d28d9",
  },
  {
    title: "Nuwi.dev",
    category: "Web Build",
    tags: ["React", "TypeScript", "Vite"],
    desc: "My personal building platform. Designed and built from scratch with a focus on performance, dark aesthetics, and content velocity.",
    year: "2024",
    color: "#8b5cf6",
  },
  {
    title: "Cortex Labs",
    category: "Branding",
    tags: ["Tech Startup", "Visual Identity", "Pitch Deck"],
    desc: "Brand strategy and visual identity for an AI research lab. Balanced approachability with technical authority through custom typography treatment.",
    year: "2023",
    color: "#7c3aed",
  },
  {
    title: "Storefront CMS",
    category: "Web Build",
    tags: ["Next.js", "Headless CMS", "E-commerce"],
    desc: "Custom headless e-commerce storefront with sub-100ms navigation. Integrated with Sanity CMS and deployed on Vercel Edge.",
    year: "2023",
    color: "#6d28d9",
  },
];

export default function Projects() {
  usePageMeta(
    "Projects — Nuwinda Lakshan",
    "Selected UX/UI design, web development and branding work by Nuwinda Lakshan.",
  );
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section style={{ padding: "80px 28px 100px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "56px" }}>
          <p style={label}>Selected Work</p>
          <h1 style={heading}>
            Projects I'm{" "}
            <span style={purple}>proud of</span>
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(15px, 1.6vw, 17px)",
            color: "#8a82ad",
            margin: "20px 0 0",
            maxWidth: "480px",
            lineHeight: 1.7,
          }}>
            A selection of design, development, and branding work.
          </p>
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "48px", flexWrap: "wrap" }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                padding: "7px 18px",
                borderRadius: "100px",
                border: `1px solid ${active === f ? "rgba(139,92,246,0.3)" : "rgba(139,92,246,0.1)"}`,
                background: active === f ? "rgba(139,92,246,0.12)" : "transparent",
                color: active === f ? "#a78bfa" : "#8a82ad",
                cursor: "pointer",
                transition: "all 0.18s ease",
                letterSpacing: "0.02em",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(320px, 100%), 1fr))",
            gap: "20px",
            marginBottom: "80px",
          }}
        >
          {filtered.map(({ title, category, tags, desc, year, color }) => (
            <div
              key={title}
              style={{
                background: "rgba(139,92,246,0.035)",
                border: "1px solid rgba(139,92,246,0.1)",
                borderRadius: "20px",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                cursor: "pointer",
                transition: "border-color 0.2s, transform 0.2s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${color}40`;
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(139,92,246,0.1)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              {/* Accent line */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: `linear-gradient(90deg, ${color}, transparent)`,
                borderRadius: "20px 20px 0 0",
              }} />

              {/* Placeholder visual */}
              <div style={{
                width: "100%",
                height: "160px",
                borderRadius: "12px",
                background: `linear-gradient(135deg, ${color}18, ${color}06)`,
                border: `1px solid ${color}20`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <div style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "32px",
                  fontWeight: 800,
                  background: `linear-gradient(130deg, ${color}, ${color}60)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  letterSpacing: "-0.03em",
                }}>
                  {title[0]}
                </div>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color,
                  }}>{category}</span>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "11px",
                    color: "#6a6290",
                    letterSpacing: "0.04em",
                  }}>{year}</span>
                </div>
                <h2 style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#f0eeff",
                  margin: "0 0 8px",
                  letterSpacing: "-0.02em",
                }}>{title}</h2>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: "#8a82ad",
                  margin: 0,
                  lineHeight: 1.65,
                }}>{desc}</p>
              </div>

              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "auto" }}>
                {tags.map((t) => (
                  <span key={t} style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "11px",
                    fontWeight: 500,
                    color: "#9087bd",
                    background: "rgba(139,92,246,0.06)",
                    border: "1px solid rgba(139,92,246,0.12)",
                    borderRadius: "100px",
                    padding: "3px 10px",
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center" }}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "15px",
            color: "#8a82ad",
            margin: "0 0 24px",
          }}>
            Interested in working together?
          </p>
          <Link to="/contact" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            padding: "12px 28px",
            borderRadius: "100px",
            textDecoration: "none",
            background: "linear-gradient(130deg, #7c3aed, #8b5cf6)",
            color: "#fff",
            letterSpacing: "0.03em",
            boxShadow: "0 0 28px rgba(139,92,246,0.3)",
          }}>
            Start a Project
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
