import { useEffect, useRef, useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// Map skill names to emoji icons
const SKILL_ICONS = {
  react: "⚛️", javascript: "📜", typescript: "🔷", node: "🟢",
  python: "🐍", css: "🎨", html: "🌐", git: "🌿", sql: "🗄️",
  mongodb: "🍃", express: "⚡", tailwind: "💨", figma: "🎭",
  linux: "🐧", networking: "🔗", cybersecurity: "🛡️",
  "data analytics": "📊", excel: "📗", power: "📊",
};

function getIcon(name) {
  const key = name.toLowerCase();
  for (const [k, v] of Object.entries(SKILL_ICONS)) {
    if (key.includes(k)) return v;
  }
  return "✦";
}

function SkillsSection() {
  const [skills, setSkills] = useState([]);
  const [message, setMessage] = useState("Loading skills...");
  const chipsRef = useRef([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/skills`)
      .then((res) => res.json())
      .then((data) => {
        setSkills(data);
        setMessage("");
      })
      .catch(() => {
        setMessage("Could not load skills. Make sure the backend is running.");
      });
  }, []);

  // Stagger reveal on scroll
  useEffect(() => {
    if (!skills.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chips = entry.target.querySelectorAll(".skill-chip");
            chips.forEach((chip, i) => {
              setTimeout(() => {
                chip.classList.add("visible");
              }, i * 60);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const grid = document.querySelector(".skills-grid-wrap");
    if (grid) observer.observe(grid);

    return () => observer.disconnect();
  }, [skills]);

  return (
    <section className="skills-section">
      <div className="section-label reveal">Skills & Technologies</div>
      <h2 className="section-title reveal delay-1">
        My <span className="grad-text">Tech Stack</span>
      </h2>
      <p
        className="reveal delay-2"
        style={{ textAlign: "center", maxWidth: "580px" }}
      >
        A curated toolkit of technologies I use to craft fast, scalable,
        and beautiful digital experiences.
      </p>

      <div className="skills-grid-wrap" style={{ width: "100%" }}>
        <div className="skills-grid">
          {message && <p style={{ color: "var(--text-muted)" }}>{message}</p>}
          {skills.map((skill, i) => (
            <span
              key={skill.id}
              className="skill-chip reveal"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <span className="skill-chip-icon">{getIcon(skill.name)}</span>
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;