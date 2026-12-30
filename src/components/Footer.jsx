
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ProgressBar from "./ProgressBar";

export default function Footer({
  sections,
  activePage,
  activeSlide,
  step,
  navigateToSlide,
}) {
  const isFirstSlide =
    activePage === 0 && activeSlide === 0;

  const isLastSlide =
    activePage === sections.length - 1 &&
    activeSlide === sections[activePage].slides.length - 1;

  const currentSection = sections[activePage];

  const isProjectsSection = currentSection.id === "projects";

  return (
    <footer className="page-footer">
      <div className="footer-left">
        <button
          className="footer-nav-button"
          onClick={() => step(-1)}
          disabled={isFirstSlide}
          aria-label="Previous slide"
        >
          <FiArrowLeft />
        </button>

        <button
          className="footer-nav-button"
          onClick={() => step(1)}
          disabled={isLastSlide}
          aria-label="Next slide"
        >
          <FiArrowRight />
        </button>

        <span className="navigation-hint">
          USE ARROW KEYS TO NAVIGATE
        </span>
      </div>

      {isProjectsSection && (
        <div className="project-navigation">
          <div className="project-navigation-label">
            <span>PROJECTS</span>

            <span>
              {String(activeSlide + 1).padStart(2, "0")}
              {" / "}
              {String(currentSection.slides.length).padStart(2, "0")}
            </span>
          </div>

          <div className="project-indicators">
            {currentSection?.slides.map((project, index) => (
              <button
                key={project?.title}
                className={`project-indicator ${
                  activeSlide === index ? "active" : ""
                }`}
                onClick={() => navigateToSlide(activePage, index)}
                aria-label={`Open ${project.title}`}
                title={project.title}
                aria-current={
                  activeSlide === index ? "step" : undefined
                }
              />
            ))}
          </div>
        </div>
      )}

      <ProgressBar
        sections={sections}
        activePage={activePage}
        activeSlide={activeSlide}
      />
    </footer>
  );
}
