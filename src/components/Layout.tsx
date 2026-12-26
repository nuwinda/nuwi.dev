import { NavLink, Outlet, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { BackgroundScene } from "./Background";
import { MotionFx } from "./MotionFx";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundColor: "#07070f",
        color: "#f0eeff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <BackgroundScene />
      <MotionFx />

      {/* Nav */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 0.3s, border-color 0.3s",
          background: scrolled
            ? "rgba(7,7,15,0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(139,92,246,0.12)"
            : "1px solid transparent",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 28px",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <NavLink
            to="/"
            style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}
          >
            <span
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "20px",
                fontWeight: 800,
                color: "#f0eeff",
                letterSpacing: "-0.02em",
              }}
            >
              Nuwi
              <span
                style={{
                  background: "linear-gradient(130deg, #7c3aed, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                .dev
              </span>
            </span>
          </NavLink>

          {/* Desktop nav */}
          <nav
            style={{
              display: "flex",
              gap: "4px",
              alignItems: "center",
            }}
            className="desktop-nav"
          >
            {navItems.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                style={({ isActive }) => ({
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  padding: "6px 16px",
                  borderRadius: "100px",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  transition: "all 0.18s ease",
                  color: isActive ? "#a78bfa" : "#8a82ad",
                  background: isActive ? "rgba(139,92,246,0.1)" : "transparent",
                  border: isActive ? "1px solid rgba(139,92,246,0.2)" : "1px solid transparent",
                })}
              >
                {label}
              </NavLink>
            ))}
            <a
              href="/contact"
              style={{
                marginLeft: "8px",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "13px",
                fontWeight: 600,
                padding: "8px 20px",
                borderRadius: "100px",
                textDecoration: "none",
                background: "linear-gradient(130deg, #7c3aed, #8b5cf6)",
                color: "#fff",
                letterSpacing: "0.03em",
                boxShadow: "0 0 20px rgba(139,92,246,0.3)",
              }}
            >
              Hire Me
            </a>
          </nav>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="burger-btn"
            style={{
              display: "none",
              background: "none",
              border: "1px solid rgba(139,92,246,0.2)",
              borderRadius: "8px",
              padding: "8px",
              cursor: "pointer",
              color: "#a78bfa",
              flexDirection: "column",
              gap: "5px",
              alignItems: "center",
              justifyContent: "center",
              width: "38px",
              height: "38px",
            }}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            style={{
              background: "rgba(7,7,15,0.97)",
              borderTop: "1px solid rgba(139,92,246,0.12)",
              padding: "16px 28px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {navItems.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                style={({ isActive }) => ({
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "15px",
                  fontWeight: 500,
                  padding: "10px 16px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  color: isActive ? "#a78bfa" : "#8c82b0",
                  background: isActive ? "rgba(139,92,246,0.08)" : "transparent",
                })}
              >
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      {/* Page content */}
      <div id="page-root" style={{ position: "relative", zIndex: 1, flex: 1, paddingTop: "64px" }}>
        <Outlet />
      </div>

      {/* Footer */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid rgba(139,92,246,0.07)",
          padding: "28px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "24px",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "12px",
            color: "#6a6290",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          © {new Date().getFullYear()} Nuwinda Lakshan · nuwi.dev
        </span>
      </footer>

      <style>{`
        @media (max-width: 680px) {
          .desktop-nav { display: none !important; }
          .burger-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
