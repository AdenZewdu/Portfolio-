import { useState, useRef, useEffect } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  // Scroll reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      }),
      { threshold: 0.12 }
    );
    [leftRef.current, rightRef.current].forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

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
      .catch(() => {
        setStatus({ type: "error", text: "⚠ Could not send. Please try again or email me directly." });
      })
      .finally(() => setSending(false));
  };

  const socials = [
    { icon: "🐙", label: "GitHub", href: "https://github.com/" },
    { icon: "💼", label: "LinkedIn", href: "https://linkedin.com/" },
    { icon: "🐦", label: "Twitter", href: "https://twitter.com/" },
  ];

  const contactDetails = [
    { icon: "📧", text: "adenzewdu91@gmail.com" },
    { icon: "📍", text: "Available Remotely" },
    { icon: "⏰", text: "Responds within 24 hours" },
  ];

  return (
    <section className="contact" style={{ maxWidth: "1100px" }}>
      <div className="contact-layout">
        {/* Left: Info */}
        <div className="contact-info reveal-left" ref={leftRef}>
          <div className="section-label">Contact</div>
          <h2>
            Let's <span className="grad-text">Work Together</span>
          </h2>
          <p>
            Have a project in mind, a question, or just want to say hello?
            I'm always open to exciting conversations and new opportunities.
          </p>

          {/* Details */}
          <div className="contact-details-list">
            {contactDetails.map((d, i) => (
              <div key={i} className="contact-detail-item">
                <div className="contact-detail-icon">{d.icon}</div>
                <span>{d.text}</span>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="contact-socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-link"
                aria-label={s.label}
              >
                <span>{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <div className="contact-form-wrap glass-card reveal-right" ref={rightRef}>
          {status.text && (
            <div className={`status-msg ${status.type}`}>{status.text}</div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">
                Name
              </label>
              <input
                id="contact-name"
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
              <label className="form-label" htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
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
              <label className="form-label" htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project or opportunity..."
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
              {sending ? (
                <>
                  <span
                    style={{
                      display: "inline-block",
                      width: 14,
                      height: 14,
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "white",
                      borderRadius: "50%",
                      animation: "spin 0.7s linear infinite",
                    }}
                  />
                  Sending...
                </>
              ) : (
                <>Send Message ✦</>
              )}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}

export default ContactSection;