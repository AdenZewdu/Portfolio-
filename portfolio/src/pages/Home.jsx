import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import SkillsSection from "../components/SkillsSection";
import ProjectsSection from "../components/ProjectsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import useScrollReveal from "../hooks/useScrollReveal";

function Home() {
  useScrollReveal();

  return (
    <>
      {/* Hero — full viewport, no section wrapper needed */}
      <div id="home">
        <Hero />
      </div>

      {/* Divider */}
      <div className="section-divider" />

      {/* About */}
      <div id="about">
        <AboutSection />
      </div>

      <div className="section-divider" />

      {/* Skills */}
      <div id="skills">
        <SkillsSection />
      </div>

      <div className="section-divider" />

      {/* Projects */}
      <div id="projects">
        <ProjectsSection />
      </div>

      <div className="section-divider" />

      {/* Contact */}
      <div id="contact">
        <ContactSection />
      </div>

      <Footer />
    </>
  );
}

export default Home;