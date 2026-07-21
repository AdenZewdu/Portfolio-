import { useEffect, useRef, useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// ---------- Particle Canvas ----------
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const createParticles = () => {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 14000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.4 + 0.3,
          dx: (Math.random() - 0.5) * 0.35,
          dy: (Math.random() - 0.5) * 0.35,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168, 85, 247, ${p.opacity})`;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.12 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    createParticles();
    draw();

    const ro = new ResizeObserver(() => {
      resize();
      createParticles();
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="hero-canvas"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}

// ---------- Counting Stat ----------
function StatCounter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 1400;
          const step = (end / duration) * 16;
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);

  return (
    <span ref={ref} className="hero-stat-number">
      {count}{suffix}
    </span>
  );
}

// ---------- Hero ----------
function Hero() {
  const [profile, setProfile] = useState({
    name: "",
    title: "",
    bio: "",
  });

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/profile`)
      .then((res) => res.json())
      .then((data) => {
        setProfile({
          name: data.name || "",
          title: data.title || "",
          bio: data.bio || "",
        });
      })
      .catch(() => {});
  }, []);

  // Parallax Orbs
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      
      const orbs = document.querySelectorAll(".hero-orb");
      if (orbs[0]) orbs[0].style.transform = `translate(${x * 1.5}px, ${y * 1.5}px)`;
      if (orbs[1]) orbs[1].style.transform = `translate(${x * -1.2}px, ${y * -1.2}px)`;
      if (orbs[2]) orbs[2].style.transform = `translate(${x * 0.8}px, ${y * 0.8}px)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Magnetic Button Effect
  const handleMagneticMove = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };

  const handleMagneticLeave = (e) => {
    const btn = e.currentTarget;
    btn.style.transform = "translate(0px, 0px)";
  };

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero-section" id="hero-inner">
      {/* Particle background */}
      <ParticleCanvas />

      {/* Ambient orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      {/* Main content */}
      <div className="hero-content">
        {/* Badge */}
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="hero-name">
          Hi, I'm{" "}
          <span className="hero-name-grad">{profile.name}</span>
        </h1>

        {/* Title */}
        <div className="hero-title-wrap">
          <span className="hero-title-line" />
          <p className="hero-title">{profile.title}</p>
          <span className="hero-title-line" />
        </div>

        {/* Bio */}
        <p className="hero-bio">{profile.bio}</p>

        {/* CTAs */}
        <div className="hero-cta-row">
          <button
            className="btn-primary interactive"
            onClick={() => scrollTo("projects")}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            style={{ transition: "transform 0.1s ease-out, box-shadow 0.3s ease" }}
          >
            View My Work ✦
          </button>
          <button
            className="btn-outline interactive"
            onClick={() => scrollTo("contact")}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            style={{ transition: "transform 0.1s ease-out, box-shadow 0.3s ease" }}
          >
            Get In Touch
          </button>
        </div>

        {/* Stats */}
        <div className="hero-stats-row">
          <div className="hero-stat">
            <StatCounter end={1} suffix="+" />
            <span className="hero-stat-label">Years Exp.</span>
          </div>
          <div className="hero-stat">
            <StatCounter end={5} suffix="+" />
            <span className="hero-stat-label">Projects</span>
          </div>
          <div className="hero-stat">
            <StatCounter end={100} suffix="%" />
            <span className="hero-stat-label">Dedication</span>
          </div>
          <div className="hero-stat">
            <StatCounter end={5} suffix="+" />
            <span className="hero-stat-label">Tech Stack</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hero-scroll-indicator"
        onClick={() => scrollTo("about")}
        role="button"
        aria-label="Scroll down"
      >
        <div className="hero-scroll-mouse">
          <div className="hero-scroll-dot" />
        </div>
        <span className="hero-scroll-text">Scroll</span>
      </div>
    </section>
  );
}

export default Hero;