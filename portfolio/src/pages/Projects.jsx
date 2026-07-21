import { useEffect, useRef, useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";
import ProjectModal from "../components/ProjectModal";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function TechBadges({ tech }) {
  if (!tech) return null;
  const items = tech.split(/[,•|\/]/).map((t) => t.trim()).filter(Boolean);
  return (
    <div className="project-tech">
      {items.map((item, i) => (
        <span key={i} className="tech-badge">{item}</span>
      ))}
    </div>
  );
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [message, setMessage] = useState("Loading projects...");
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  useScrollReveal();

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/projects`)
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setMessage("");
      })
      .catch(() => {
        setMessage("Could not load projects. Make sure the backend is running.");
      });
  }, []);

  const categories = ["All", "Web", "Data", "IT"];

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) =>
          (p.category || "Web").toLowerCase() === filter.toLowerCase()
        );

  return (
    <div style={{ paddingTop: "80px" }}>
      {/* Header */}
      <section
        style={{
          maxWidth: "none",
          width: "100%",
          margin: 0,
          padding: "80px 24px 60px",
          background: "linear-gradient(to bottom, rgba(6,182,212,0.06), transparent)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div className="section-label reveal">Portfolio</div>
        <h1 className="reveal delay-1" style={{ textAlign: "center" }}>
          My <span className="grad-text">Projects</span>
        </h1>
        <p className="reveal delay-2" style={{ maxWidth: "560px", textAlign: "center" }}>
          A collection of projects across web development, data visualization,
          and IT tooling — built with a focus on performance and aesthetics.
        </p>

        {/* Filter tabs */}
        <div
          className="reveal delay-3"
          style={{ display: "flex", gap: "8px", marginTop: "8px", flexWrap: "wrap", justifyContent: "center" }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: "8px 22px",
                borderRadius: "999px",
                border: filter === cat ? "1px solid var(--violet)" : "1px solid var(--border-subtle)",
                background: filter === cat ? "var(--violet-dim)" : "var(--bg-card)",
                color: filter === cat ? "var(--violet-light)" : "var(--text-secondary)",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.25s",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section style={{ maxWidth: "1100px" }}>
        {message && (
          <p style={{ color: "var(--text-muted)", textAlign: "center" }}>{message}</p>
        )}
        <div className="project-grid">
          {filtered.map((project, i) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="project-card reveal interactive"
              style={{ transitionDelay: `${i * 100}ms`, cursor: "pointer" }}
            >
              <div className="project-image-wrap">
                {project.imageUrl ? (
                  <>
                    <img src={project.imageUrl} alt={project.title} className="admin-project-image" />
                    <div className="project-image-overlay" />
                  </>
                ) : (
                  <div className="project-placeholder">🚀</div>
                )}
              </div>
              <div className="project-card-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <TechBadges tech={project.tech} />
                <span className="project-link">
                  View Details <span className="project-link-arrow">→</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default Projects;