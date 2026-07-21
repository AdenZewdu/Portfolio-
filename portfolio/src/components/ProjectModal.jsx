import { useEffect } from "react";

function TechBadges({ tech }) {
  if (!tech) return null;
  const items = tech.split(/[,•|\/]/).map((t) => t.trim()).filter(Boolean);
  return (
    <div className="project-tech" style={{ margin: "4px 0 8px", gap: "8px" }}>
      {items.map((item, i) => (
        <span key={i} className="tech-badge">{item}</span>
      ))}
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasValidLink = project.link && project.link !== "#";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          className="modal-close-btn interactive"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Modal Image */}
        <div className="modal-image-wrap">
          {project.imageUrl ? (
            <img src={project.imageUrl} alt={project.title} />
          ) : (
            <div className="modal-image-placeholder">🚀</div>
          )}
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <h2 className="modal-title">{project.title}</h2>
          
          <TechBadges tech={project.tech} />

          <div className="modal-description">
            <p>{project.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="modal-actions">
            {hasValidLink && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary interactive"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", textDecoration: "none" }}
              >
                Visit Project ↗
              </a>
            )}
            <button
              onClick={onClose}
              className="btn-outline interactive"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
