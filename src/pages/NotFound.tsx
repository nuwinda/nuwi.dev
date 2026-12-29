import { Link } from "react-router";
import { usePageMeta } from "../usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found — Nuwi.dev", "This page doesn't exist.", { noindex: true });

  return (
    <section
      style={{
        minHeight: "calc(100vh - 150px)",
        padding: "80px 28px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <p
        aria-hidden="true"
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(96px, 20vw, 180px)",
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: "-0.04em",
          margin: 0,
          background: "linear-gradient(130deg, #7c3aed 0%, #a78bfa 55%, #c4b5fd 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        404
      </p>
      <h1
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(28px, 4vw, 40px)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          color: "#f0eeff",
          margin: "16px 0 12px",
        }}
      >
        Page not found
      </h1>
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "16px",
          lineHeight: 1.7,
          color: "#8a82ad",
          maxWidth: "420px",
          margin: "0 0 32px",
        }}
      >
        This link is broken or the page has moved.
      </p>
      <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          to="/"
          style={{
            ...button,
            background: "linear-gradient(130deg, #7c3aed, #8b5cf6)",
            color: "#fff",
            boxShadow: "0 0 28px rgba(139,92,246,0.35)",
          }}
        >
          Back to Home
        </Link>
        <Link
          to="/projects"
          style={{
            ...button,
            background: "rgba(139,92,246,0.06)",
            border: "1px solid rgba(139,92,246,0.2)",
            color: "#a78bfa",
          }}
        >
          View Projects
        </Link>
      </div>
    </section>
  );
}

const button: React.CSSProperties = {
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "14px",
  fontWeight: 600,
  padding: "13px 28px",
  borderRadius: "100px",
  textDecoration: "none",
  letterSpacing: "0.03em",
};
