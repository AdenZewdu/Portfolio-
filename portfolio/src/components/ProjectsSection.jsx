import { useEffect, useRef, useState } from "react";
import ProjectModal from "./ProjectModal";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// Parse tech string into badges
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

function ProjectCard({ project, index, onSelect }) {
  const cardRef = useRef(null);

  // 3D tilt on mouse move
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const onMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -6;
      const rotY = ((x - cx) / cx) * 6;
      card.style.transform = `translateY(-8px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    };

    const onLeave = () => {
      card.style.transform = "";
      card.style.transition = "transform 0.5s cubic-bezier(0.4,0,0.2,1)";
      setTimeout(() => { card.style.transition = ""; }, 500);
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Stagger scroll reveal
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          card.classList.add("visible");
          obs.unobserve(card);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(card);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={() => onSelect(project)}
      className="project-card reveal interactive"
      style={{ transitionDelay: `${index * 100}ms`, cursor: "pointer" }}
    >
      {/* Image */}
      <div className="project-image-wrap">
        {project.imageUrl ? (
          <>
            <img
              src={project.imageUrl}
              alt={project.title}
              className="admin-project-image"
            />
            <div className="project-image-overlay" />
          </>
        ) : (
          <div className="project-placeholder">🚀</div>
        )}
      </div>

      {/* Body */}
      <div className="project-card-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <TechBadges tech={project.tech} />
        <span className="project-link">
          View Details
          <span className="project-link-arrow">→</span>
        </span>
      </div>
    </div>
  );
}

function ProjectsSection() {
  const [projects, setProjects] = useState([]);
  const [message, setMessage] = useState("Loading projects...");
  const [selectedProject, setSelectedProject] = useState(null);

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

  return (
    <section className="projects" style={{ maxWidth: "1100px" }}>
      <div className="projects-header">
        <div className="section-label reveal">My Work</div>
        <h2 className="section-title reveal delay-1">
          Selected <span className="grad-text">Projects</span>
        </h2>
        <p className="reveal delay-2" style={{ textAlign: "center", maxWidth: "560px" }}>
          A showcase of work across web development, data analytics, and IT
          tooling — built with attention to detail and performance.
        </p>
      </div>

      {message && (
        <p style={{ color: "var(--text-muted)", textAlign: "center" }}>{message}</p>
      )}

      <div className="project-grid">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default ProjectsSection;