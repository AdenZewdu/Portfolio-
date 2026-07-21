import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  // Scroll-aware class
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section tracking via IntersectionObserver
  useEffect(() => {
    const ids = ["home", "about", "skills", "projects", "contact"];
    const observers = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [location.pathname]);

  const scrollToSection = (sectionId) => {
    const scroll = () => {
      const section = document.getElementById(sectionId);
      if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scroll, 120);
    } else {
      scroll();
    }
  };

  const links = ["home", "about", "skills", "projects", "contact"];

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <button
        type="button"
        className="nav-logo-button interactive"
        onClick={() => scrollToSection("home")}
        aria-label="Go to top"
      >
        <span className="logo-text">Aden.dev</span>
      </button>

      <div className="links">
        {links.map((link) => (
          <button
            key={link}
            type="button"
            className={`nav-link-button interactive${activeSection === link ? " active" : ""}`}
            onClick={() => scrollToSection(link)}
            aria-label={`Navigate to ${link}`}
          >
            {link.charAt(0).toUpperCase() + link.slice(1)}
          </button>
        ))}
        
        <button 
          className="theme-toggle interactive" 
          onClick={toggleTheme}
          aria-label="Toggle theme"
          style={{
            background: "transparent",
            border: "1px solid var(--border-subtle)",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "none",
            marginLeft: "8px",
            color: "var(--text-primary)",
            fontSize: "1rem"
          }}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;