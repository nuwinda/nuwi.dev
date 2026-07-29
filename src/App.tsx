import { useState, useEffect } from "react";
import profilePhoto from "@/imports/0f80fef7-2f1f-4ecb-8abb-d819f4d6f755.JPG";
import { Analytics } from "@vercel/analytics/next"

const services = ["UX / UI Design", "Web Build", "Personal Branding"];

function useTypewriter(words: string[], speed = 78, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    if (waiting) return;
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, charIdx + 1);
        setDisplay(next);
        if (charIdx + 1 === current.length) {
          setWaiting(true);
          setTimeout(() => {
            setWaiting(false);
            setDeleting(true);
          }, pause);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        const next = current.slice(0, charIdx - 1);
        setDisplay(next);
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setWordIdx((i) => (i + 1) % words.length);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause, waiting]);

  return display;
}

function NoiseLayer() {
  return (
    <svg
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: 0.035,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <filter id="n">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#n)" />
    </svg>
  );
}

function GridLayer() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(139,92,246,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.045) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

function Orb({ style }: { style: React.CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        borderRadius: "50%",
        filter: "blur(90px)",
        pointerEvents: "none",
        zIndex: 0,
        ...style,
      }}
    />
  );
}

function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.001.022.014.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
    </svg>
  );
}

function TwitterXIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.743l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}
function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

const socials = [
  { label: "Discord", href: "https://discord.gg/yBh6xbqN", icon: <DiscordIcon />, hoverColor: "#5865f2" },
  { label: "Twitter / X", href: "https://x.com/nuwinda_lakshan", icon: <TwitterXIcon />, hoverColor: "#e7e9ea" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nuwinda-lakshan-344a73214/", icon: <LinkedInIcon />, hoverColor: "#0a66c2" },
  { label: "Instagram", href: "https://www.instagram.com/nuwinda_lakshan/", icon: <InstagramIcon />, hoverColor: "#e1306c" },
  { label: "Email", href: "mailto:nuwindalakshan@icloud.com", icon: <EmailIcon />, hoverColor: "#0a66c2" },
];

export default function App() {
  const typed = useTypewriter(services);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#07070f",
        overflowX: "hidden",
      }}
    >
      <NoiseLayer />
      <GridLayer />
      <Orb
        style={{
          width: "700px",
          height: "700px",
          top: "-280px",
          right: "-180px",
          background: "radial-gradient(circle, rgba(109,40,217,0.20) 0%, transparent 70%)",
        }}
      />
      <Orb
        style={{
          width: "560px",
          height: "560px",
          bottom: "-180px",
          left: "-150px",
          background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
        }}
      />

      <main
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
          maxWidth: "800px",
          padding: "72px 28px 48px",
          textAlign: "center",
        }}
      >
        {/* Profile avatar */}
        <div style={{ position: "relative", marginBottom: "40px" }}>
          <div
            style={{
              position: "absolute",
              inset: "-5px",
              borderRadius: "50%",
              background: "conic-gradient(from 0deg, #8b5cf6, #6d28d9, #4c1d95, #7c3aed, #8b5cf6)",
              zIndex: 0,
              animation: "rotateBorder 10s linear infinite",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "-20px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 68%)",
              filter: "blur(12px)",
              zIndex: 0,
            }}
          />
          <img
            src={profilePhoto}
            alt="Nuwinda Lakshan — UX/UI Designer and Web Builder"
            style={{
              position: "relative",
              zIndex: 1,
              width: "152px",
              height: "152px",
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "center 10%",
              border: "3px solid #07070f",
              display: "block",
            }}
          />
        </div>

        {/* Status badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(139,92,246,0.07)",
            border: "1px solid rgba(139,92,246,0.2)",
            borderRadius: "100px",
            padding: "6px 16px",
            marginBottom: "28px",
          }}
        >
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "#8b5cf6",
              boxShadow: "0 0 8px #8b5cf6",
              animation: "glowPulse 2s ease-in-out infinite",
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "12px",
              fontWeight: 500,
              color: "#a89ecf",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Building in progress
          </span>
        </div>

        {/* Name */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(11px, 1.2vw, 13px)",
            fontWeight: 500,
            letterSpacing: "0.3em",
            color: "#8b5cf6",
            textTransform: "uppercase",
            margin: "0 0 20px",
          }}
        >
          Nuwinda Lakshan
        </p>

        {/* Hero headline */}
        <h1
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(44px, 8vw, 100px)",
            fontWeight: 800,
            lineHeight: 0.95,
            margin: "0",
            letterSpacing: "-0.03em",
            color: "#f0eeff",
          }}
        >
          We Will Be{" "}
          <br />
          <span
            style={{
              background: "linear-gradient(130deg, #7c3aed 0%, #a78bfa 55%, #c4b5fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Live Soon
          </span>
        </h1>

        {/* Typewriter line */}
        <div
          style={{
            marginTop: "36px",
            height: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(14px, 1.6vw, 17px)",
              fontWeight: 400,
              color: "#3e3660",
            }}
          >
            Crafting —
          </span>
          <span
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(14px, 1.6vw, 17px)",
              fontWeight: 600,
              color: "#a78bfa",
              minWidth: "200px",
              textAlign: "left",
            }}
          >
            {typed}
            <span
              style={{
                display: "inline-block",
                width: "2px",
                height: "1em",
                background: "#8b5cf6",
                marginLeft: "2px",
                verticalAlign: "middle",
                animation: "blink 1s step-end infinite",
              }}
            />
          </span>
        </div>

        {/* Hairline */}
        <div
          style={{
            width: "1px",
            height: "48px",
            background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.4), transparent)",
            margin: "36px auto",
          }}
        />

        {/* Service pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            justifyContent: "center",
            marginBottom: "56px",
          }}
        >
          {services.map((s) => (
            <span
              key={s}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12.5px",
                fontWeight: 500,
                color: "#9d7fe8",
                background: "rgba(139,92,246,0.06)",
                border: "1px solid rgba(139,92,246,0.16)",
                borderRadius: "100px",
                padding: "7px 20px",
                letterSpacing: "0.05em",
              }}
            >
              {s}
            </span>
          ))}
        </div>

        {/* Social links */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {socials.map(({ label, href, icon, hoverColor }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              onMouseEnter={() => setHovered(label)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 22px",
                borderRadius: "100px",
                border: `1px solid ${hovered === label ? hoverColor + "55" : "rgba(139,92,246,0.14)"}`,
                background: hovered === label ? hoverColor + "10" : "rgba(139,92,246,0.035)",
                color: hovered === label ? hoverColor : "#6b5f9e",
                textDecoration: "none",
                fontSize: "13px",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
                letterSpacing: "0.02em",
                transition: "all 0.18s ease",
                cursor: "pointer",
                boxShadow: hovered === label ? `0 0 20px ${hoverColor}18` : "none",
              }}
            >
              {icon}
              <span>{label}</span>
            </a>
          ))}
        </div>
      </main>

      <footer
        style={{
          position: "relative",
          zIndex: 1,
          padding: "20px 24px",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          borderTop: "1px solid rgba(139,92,246,0.06)",
        }}
      >
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "11.5px",
            color: "#25203a",
            margin: 0,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          © 2025 Nuwinda Lakshan · nuwi.dev
        </p>
      </footer>

      <style>{`
        @keyframes rotateBorder {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 6px #8b5cf6; }
          50% { opacity: 0.35; box-shadow: 0 0 14px #8b5cf6; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (max-width: 560px) {
          main { padding: 52px 20px 36px !important; }
          h1 { font-size: 52px !important; }
        }
      `}</style>
    </div>
  );
}
