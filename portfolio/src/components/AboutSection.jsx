import { useEffect, useRef, useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function AboutSection() {
  const [about, setAbout] = useState("");

  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/profile`)
      .then((res) => res.json())
      .then((data) => {
        if (data.about) setAbout(data.about);
      })
      .catch(() => {});
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    [leftRef.current, rightRef.current].forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const highlights = [
    { icon: "💻", label: "React & Modern JavaScript" },
    { icon: "📊", label: "Data Analytics & Visualization" },
    { icon: "🛡️", label: "Cybersecurity" },
  ];

  return (
    <section className="about-section" ref={sectionRef}>
      {/* Left: Text */}
      <div className="about-text-col reveal-left" ref={leftRef}>
        <div className="section-label">About Me</div>
        <h2 style={{ textAlign: "left", margin: 0 }}>
          Building the Web,{" "}
          <span className="grad-text">One Pixel at a Time</span>
        </h2>

        <p>{about}</p>
        <p>
          I focus on the React ecosystem, creating interfaces that are fast,
          accessible, and visually compelling. Outside of code, I'm passionate
          about networking architecture and exploring how data tells stories.
        </p>

        {/* Highlights */}
        <div className="about-highlights">
          {highlights.map((h, i) => (
            <div className="about-highlight-item" key={i}>
              <div className="about-highlight-icon">{h.icon}</div>
              <span>{h.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Card column */}
      <div className="about-card-col reveal-right" ref={rightRef}>
        {/* Code card */}
        <div className="about-code-card glass-card">
          <div className="code-line">
            <span className="code-ln">1</span>
            <span>
              <span className="code-keyword">const </span>
              <span className="code-variable">developer</span>
              <span className="code-bracket"> = {"{"}</span>
            </span>
          </div>
          <div className="code-line">
            <span className="code-ln">2</span>
            <span>
              &nbsp;&nbsp;<span className="code-property">name</span>
              <span>: </span>
              <span className="code-string">'Aden'</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="code-ln">3</span>
            <span>
              &nbsp;&nbsp;<span className="code-property">role</span>
              <span>: </span>
              <span className="code-string">'Full-Stack Dev'</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="code-ln">4</span>
            <span>
              &nbsp;&nbsp;<span className="code-property">focus</span>
              <span>: [</span>
            </span>
          </div>
          <div className="code-line">
            <span className="code-ln">5</span>
            <span>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">'React'</span>,{" "}
              <span className="code-string">'Node.js'</span>,
            </span>
          </div>
          <div className="code-line">
            <span className="code-ln">6</span>
            <span>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-string">'Data Analytics'</span>
            </span>
          </div>
          <div className="code-line">
            <span className="code-ln">7</span>
            <span>&nbsp;&nbsp;],</span>
          </div>
          <div className="code-line">
            <span className="code-ln">8</span>
            <span>
              &nbsp;&nbsp;<span className="code-property">status</span>
              <span>: </span>
              <span className="code-value">true</span>
              <span> </span>
              <span style={{ color: "#637777" }}>{"// open to work"}</span>
            </span>
          </div>
          <div className="code-line">
            <span className="code-ln">9</span>
            <span className="code-bracket">{"}"}</span>
          </div>
        </div>

        {/* Avatar card */}
        <div className="about-avatar-card glass-card">
          <div className="about-avatar-ring">
            <div className="about-avatar-inner">👨‍💻</div>
          </div>
          <div className="about-avatar-info">
            <h3>Aden</h3>
            <p>FullStack Developer & IT Professional</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;