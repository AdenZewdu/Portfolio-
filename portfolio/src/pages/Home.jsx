// Import the main Hero component (landing section)
import Hero from "../components/Hero";
// Import the About section
import AboutSection from "../components/AboutSection";
// Import the Skills section
import SkillsSection from "../components/SkillsSection";
// Import the Projects section
import ProjectsSection from "../components/ProjectsSection";
// Import the Contact section
import ContactSection from "../components/ContactSection";
// Import the Footer component
import Footer from "../components/Footer";
// Import the custom hook that triggers scroll-based reveal animations
import useScrollReveal from "../hooks/useScrollReveal";

function Home() {
  useScrollReveal();

  return (
    <>
      <div id="home">
        <Hero />
      </div>

      <div id="about" className="fade-in">
        <AboutSection />
      </div>

      <div id="skills" className="fade-in">
        <SkillsSection />
      </div>

      <div id="projects" className="fade-in">
        <ProjectsSection />
      </div>

      <div id="contact" className="fade-in">
        <ContactSection />
      </div>

      <Footer />
    </>
  );
}

export default Home;