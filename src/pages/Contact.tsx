import { useState } from "react";
import emailjs from "@emailjs/browser";
import { usePageMeta } from "../usePageMeta";

/* EmailJS config — set these in .env.local (see .env.example) */
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
const CONTACT_EMAIL = "nuwindalakshan@icloud.com";

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
}
function TikTokIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>;
}
function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
}
function InstagramIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>;
}

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nuwinda-lakshan-344a73214/", icon: <LinkedInIcon />, color: "#0a66c2" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597761219859", icon: <FacebookIcon />, color: "#1877f2" },
  { label: "Instagram", href: "https://www.instagram.com/nuwi.dev_/", icon: <InstagramIcon />, color: "#e1306c" },
  { label: "TikTok", href: "https://www.tiktok.com/@nuwi.dev", icon: <TikTokIcon />, color: "#e7e9ea" },
];

const services = ["UX / UI Design", "Web Build", "Personal Branding", "Other"];

export default function Contact() {
  usePageMeta(
    "Contact — Nuwinda Lakshan",
    "Get in touch with Nuwinda Lakshan about a UX/UI design, web development or branding project.",
  );
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    // Bots fill hidden fields; pretend success and send nothing.
    if (honeypot) { setSent(true); return; }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error("EmailJS is not configured: set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY in .env.local");
      setStatus("error");
      setError(`The contact form isn't set up yet. Please email me directly at ${CONTACT_EMAIL}.`);
      return;
    }

    setStatus("sending");
    setError("");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          // Names used by the "Contact Us" template in EmailJS
          from_name: form.name,
          from_email: form.email,
          title: form.service || "New message",
          reply_to: form.email,
          service: form.service || "Not specified",
          message: form.message,
          time: new Date().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
        },
        { publicKey: EMAILJS_PUBLIC_KEY, limitRate: { id: "contact-form", throttle: 10000 } },
      );
      setStatus("idle");
      setSent(true);
    } catch (err) {
      console.error("EmailJS send failed", err);
      setStatus("error");
      const text = (err as { text?: string })?.text;
      setError(
        text?.toLowerCase().includes("too many")
          ? "You're sending messages a little too fast — please wait a few seconds and try again."
          : `Sorry, your message couldn't be sent. Please try again, or email me at ${CONTACT_EMAIL}.`,
      );
    }
  };

  return (
    <section style={{ padding: "80px 28px 100px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "64px" }}>
          <p style={label}>Get in Touch</p>
          <h1 style={heading}>
            Let's build something{" "}
            <span style={purple}>together</span>
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(15px, 1.6vw, 17px)",
            color: "#8a82ad",
            margin: "20px 0 0",
            maxWidth: "480px",
            lineHeight: 1.7,
          }}>
            Drop me a message and I'll get back to you within 24 hours.
            No templates, no auto-replies.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 400px",
            gap: "48px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Form */}
          {sent ? (
            <div style={{
              background: "rgba(139,92,246,0.06)",
              border: "1px solid rgba(139,92,246,0.2)",
              borderRadius: "20px",
              padding: "64px 48px",
              textAlign: "center",
            }}>
              <div style={{ fontSize: "48px", marginBottom: "20px" }}>✦</div>
              <h2 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "28px",
                fontWeight: 700,
                color: "#f0eeff",
                margin: "0 0 12px",
              }}>Message sent!</h2>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                color: "#8a82ad",
                margin: "0 0 32px",
                lineHeight: 1.6,
              }}>
                Thanks for reaching out, {form.name.split(" ")[0]}. I'll be in touch soon.
              </p>
              <button
                onClick={() => { setSent(false); setStatus("idle"); setError(""); setForm({ name: "", email: "", service: "", message: "" }); }}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  padding: "10px 24px",
                  borderRadius: "100px",
                  border: "1px solid rgba(139,92,246,0.2)",
                  background: "transparent",
                  color: "#a78bfa",
                  cursor: "pointer",
                }}
              >
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} aria-busy={status === "sending"} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Spam trap — hidden from people, filled by bots */}
              <input
                type="text"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="form-row">
                <div>
                  <label htmlFor="contact-name" style={fieldLabel}>Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" style={fieldLabel}>Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" style={fieldLabel}>Service</label>
                <select
                  id="contact-service"
                  name="service"
                  value={form.service}
                  onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                  style={{ ...inputStyle, color: form.service ? "#f0eeff" : "#6a6290" }}
                >
                  <option value="" disabled>What can I help with?</option>
                  {services.map((s) => (
                    <option key={s} value={s} style={{ background: "#0f0f1a", color: "#f0eeff" }}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" style={fieldLabel}>Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Tell me about your project..."
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  style={{ ...inputStyle, resize: "vertical", minHeight: "140px", lineHeight: 1.6 }}
                />
              </div>

              {status === "error" && (
                <p role="alert" style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: "#fca5a5",
                  background: "rgba(239,68,68,0.08)",
                  border: "1px solid rgba(239,68,68,0.25)",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  margin: 0,
                }}>{error}</p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  padding: "13px 28px",
                  borderRadius: "100px",
                  border: "none",
                  background: "linear-gradient(130deg, #7c3aed, #8b5cf6)",
                  color: "#fff",
                  letterSpacing: "0.03em",
                  boxShadow: "0 0 28px rgba(139,92,246,0.35)",
                  alignSelf: "flex-start",
                  opacity: status === "sending" ? 0.7 : 1,
                  cursor: status === "sending" ? "wait" : "pointer",
                }}
              >
                {status === "sending" ? "Sending…" : "Send Message →"}
              </button>
            </form>
          )}

          {/* Sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Info card */}
            <div style={{
              background: "rgba(139,92,246,0.04)",
              border: "1px solid rgba(139,92,246,0.1)",
              borderRadius: "20px",
              padding: "28px",
            }}>
              <h2 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "16px",
                fontWeight: 700,
                color: "#f0eeff",
                margin: "0 0 20px",
                letterSpacing: "-0.01em",
              }}>Contact Info</h2>
              {[
                { icon: "✉", label: "Email", val: CONTACT_EMAIL },
                { icon: "📍", label: "Location", val: "Sri Lanka — Remote Worldwide" },
                { icon: "⏱", label: "Response", val: "Within 24 hours" },
              ].map(({ icon, label: l, val }) => (
                <div key={l} style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                  <span style={{ fontSize: "16px", marginTop: "1px", flexShrink: 0 }}>{icon}</span>
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#6a6290", margin: "0 0 2px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 500 }}>{l}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#8c82b0", margin: 0 }}>{val}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div style={{
              background: "rgba(139,92,246,0.04)",
              border: "1px solid rgba(139,92,246,0.1)",
              borderRadius: "20px",
              padding: "28px",
            }}>
              <h2 style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "16px",
                fontWeight: 700,
                color: "#f0eeff",
                margin: "0 0 20px",
                letterSpacing: "-0.01em",
              }}>Find Me Online</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {socials.map(({ label: l, href, icon, color }) => (
                  <a
                    key={l}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={l}
                    onMouseEnter={() => setHovered(l)}
                    onMouseLeave={() => setHovered(null)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 14px",
                      borderRadius: "12px",
                      border: `1px solid ${hovered === l ? color + "40" : "rgba(139,92,246,0.08)"}`,
                      background: hovered === l ? color + "0d" : "transparent",
                      color: hovered === l ? color : "#9087bd",
                      textDecoration: "none",
                      transition: "all 0.18s ease",
                    }}
                  >
                    {icon}
                    <span style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                    }}>{l}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        input::placeholder, textarea::placeholder { color: #6a6290; }
        input:focus, textarea:focus, select:focus {
          outline: none;
          border-color: rgba(139,92,246,0.4) !important;
          box-shadow: 0 0 0 3px rgba(139,92,246,0.1);
        }
        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .form-row { grid-template-columns: 1fr !important; }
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

const fieldLabel: React.CSSProperties = {
  display: "block",
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "12px",
  fontWeight: 500,
  color: "#8a82ad",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  marginBottom: "8px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  fontFamily: "'DM Sans', sans-serif",
  fontSize: "14px",
  color: "#f0eeff",
  background: "rgba(139,92,246,0.04)",
  border: "1px solid rgba(139,92,246,0.15)",
  borderRadius: "12px",
  padding: "12px 16px",
  outline: "none",
  transition: "border-color 0.18s, box-shadow 0.18s",
  WebkitAppearance: "none",
};
