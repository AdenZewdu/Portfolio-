import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);
  useScrollReveal();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });

    fetch(`${API_BASE_URL}/api/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => {
        if (!res.ok) throw new Error("fail");
        return res.json();
      })
      .then(() => {
        setForm({ name: "", email: "", message: "" });
        setStatus({ type: "success", text: "✓ Message sent! I'll get back to you soon." });
      })
      .catch(() =>
        setStatus({ type: "error", text: "⚠ Could not send. Please try again." })
      )
      .finally(() => setSending(false));
  };

  return (
    <div style={{ paddingTop: "80px" }}>
      {/* Header strip */}
      <section
        style={{
          maxWidth: "none",
          width: "100%",
          margin: 0,
          padding: "80px 24px 60px",
          background: "linear-gradient(to bottom, rgba(124,58,237,0.06), transparent)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div className="section-label reveal">Say Hello</div>
        <h1 className="reveal delay-1" style={{ textAlign: "center" }}>
          Get In <span className="grad-text">Touch</span>
        </h1>
        <p className="reveal delay-2" style={{ maxWidth: "520px", textAlign: "center" }}>
          Whether you have a project idea, an opportunity, or just want to chat
          — my inbox is always open.
        </p>
      </section>

      {/* Two-column layout */}
      <section style={{ maxWidth: "1100px" }}>
        <div className="contact-layout">
          {/* Left: Info */}
          <div className="contact-info reveal-left">
            <h2 style={{ textAlign: "left", fontSize: "1.6rem" }}>
              Let's <span className="grad-text">Connect</span>
            </h2>
            <p style={{ textAlign: "left", maxWidth: "none", margin: 0 }}>
              I'm currently available for freelance projects and full-time
              opportunities. I respond to all messages within 24 hours.
            </p>

            <div className="contact-details-list">
              {[
                { icon: "📧", text: "adenzewdu91@gmail.com" },
                { icon: "📍", text: "Remote — Available Worldwide" },
                { icon: "⏰", text: "Typically responds in &lt;24h" },
                { icon: "🟢", text: "Open to Work" },
              ].map((d, i) => (
                <div key={i} className="contact-detail-item">
                  <div className="contact-detail-icon">{d.icon}</div>
                  <span dangerouslySetInnerHTML={{ __html: d.text }} />
                </div>
              ))}
            </div>

            <div className="contact-socials">
              {[
                { icon: "🐙", label: "GitHub", href: "https://github.com/" },
                { icon: "💼", label: "LinkedIn", href: "https://linkedin.com/" },
                { icon: "🐦", label: "Twitter", href: "https://twitter.com/" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-link"
                >
                  <span>{s.icon}</span>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-form-wrap glass-card reveal-right">
            {status.text && (
              <div className={`status-msg ${status.type}`}
                style={{ marginBottom: "16px" }}
              >
                {status.text}
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="page-contact-name">Name</label>
                <input
                  id="page-contact-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="page-contact-email">Email</label>
                <input
                  id="page-contact-email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="page-contact-message">Message</label>
                <textarea
                  id="page-contact-message"
                  name="message"
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="form-textarea"
                />
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={sending}
                style={{ opacity: sending ? 0.7 : 1 }}
              >
                {sending ? "Sending..." : "Send Message ✦"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default Contact;