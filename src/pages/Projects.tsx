import { useState } from "react";
import { Link } from "react-router";
import { usePageMeta } from "../usePageMeta";
import { projects } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";

const filters = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  usePageMeta(
    "Projects — Nuwinda Lakshan",
    "Projects designed and built by Nuwinda Lakshan, with the full story behind each one.",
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
            Real projects, with the story of how each one was made.
          </p>
        </div>

        {/* Filter tabs: shown once there are two or more categories */}
        {filters.length > 2 && <div style={{ display: "flex", gap: "8px", marginBottom: "48px", flexWrap: "wrap" }}>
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
        </div>}

        {/* Project list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "80px" }}>
          {filtered.map((p) => <ProjectCard key={p.slug} project={p} />)}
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
            display: "inline-block",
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
