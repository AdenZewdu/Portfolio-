import useScrollReveal from "../hooks/useScrollReveal";

function About() {
  useScrollReveal();

  const highlights = [
    { icon: "🎓", title: "Education", body: "IT & Computer Science background with continuous self-learning in web development and data analytics." },
    { icon: "💻", title: "Development", body: "Building modern React applications with clean architecture, performance optimization, and great UX." },
    { icon: "🔧", title: "IT Support", body: "Hands-on experience with networking, system administration, hardware troubleshooting, and cybersecurity." },
    { icon: "📊", title: "Data Analytics", body: "Turning raw data into insights using Python, SQL, and visualization tools to support decision-making." },
  ];

  return (
    <div style={{ paddingTop: "80px" }}>
      {/* Hero strip */}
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
        <div className="section-label reveal">The Person Behind the Code</div>
        <h1 className="reveal delay-1" style={{ textAlign: "center" }}>
          About <span className="grad-text">Me</span>
        </h1>
        <p className="reveal delay-2" style={{ maxWidth: "600px", textAlign: "center" }}>
          I'm Aden — a FullStack Developer, IT professional, and data enthusiast
          who loves solving problems and crafting elegant digital experiences.
        </p>
      </section>

      {/* Cards grid */}
      <section style={{ maxWidth: "1100px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            width: "100%",
          }}
        >
          {highlights.map((h, i) => (
            <div
              key={i}
              className={`glass-card reveal delay-${i + 1}`}
              style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}
            >
              <span style={{ fontSize: "2rem" }}>{h.icon}</span>
              <h3 style={{ textAlign: "left", margin: 0, color: "var(--text-primary)" }}>
                {h.title}
              </h3>
              <p style={{ textAlign: "left", margin: 0, fontSize: "0.92rem", maxWidth: "none" }}>
                {h.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;