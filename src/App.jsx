
import { motion } from "motion/react";
import { FiCode } from "react-icons/fi";

import "./index.css";

// Data
import { sections } from "./data/sections";

// Components
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import PageTransition from "./components/PageTransition";
import Footer from "./components/Footer";
import ProjectPreview from "./components/ProjectPreview";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";

// Navigation Hook
import useSlideNavigation from "./hooks/useSlideNavigation";

const pageComponents = [
  Home,
  About,
  Skills,
  Projects,
  Experience,
  Contact,
];

function App() {
  const {
    activePage,
    activeSlide,
    direction,
    menuOpen,
    toggleMenu,
    navigateToSection,
    step,
    navigateToSlide
  } = useSlideNavigation();

  const section = sections[activePage];
  const current = section.slides[activeSlide];

console.log("All Project Slides:", sections[3].slides);
console.log(sections[3].slides.length);
console.log(sections[3].slides[0].title);

  const CurrentPage = pageComponents[activePage];

  return (
    <main className="portfolio">
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Background Effects */}
      <div className="ambient ambient-pink" />
      <div className="ambient ambient-blue" />

      {/* Navbar */}
      <Navbar
        sections={sections}
        activePage={activePage}
        menuOpen={menuOpen}
        toggleMenu={toggleMenu}
        navigateToSection={navigateToSection}
      />

      {/* Page Counter */}
      <div className="page-counter">
        <span>{String(activePage + 1).padStart(2, "0")}</span>
        <span className="counter-divider">/</span>
        <span>{String(sections.length).padStart(2, "0")}</span>
      </div>

      {/* Main Slideshow */}
      <section className="page-stage">
        <PageTransition
          slide={current}
          direction={direction}
        >
          {/* Dynamic Page Content */}
          <CurrentPage
            slide={current}
            step={step}
          />

          
          {/* Right Side Visual */}

          {section.id === "projects" ? (
            <ProjectPreview slide={current} />
          ) : (
            <div className="hero-visual">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />

              <motion.div
                className="visual-card"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="visual-code">
                  {"< />"}
                </span>

                <span className="visual-caption">
                  Designing. Developing. Creating.
                </span>
              </motion.div>

              <div className="floating-tag tag-one">
                React.js
              </div>

              <div className="floating-tag tag-two">
                Node.js
              </div>

              <div className="floating-tag tag-three">
                MongoDB
              </div>
            </div>
          )}

        </PageTransition>
      </section>

      {/* Footer */}
      <Footer
        sections={sections}
        activePage={activePage}
        activeSlide={activeSlide}
        step={step}
        navigateToSlide={navigateToSlide}
      />
    </main>
  );
}

export default App;
