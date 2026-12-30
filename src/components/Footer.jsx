
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import ProgressBar from "./ProgressBar";

export default function Footer({
  sections,
  activePage,
  activeSlide,
  step,
}) {
  const isFirstSlide =
    activePage === 0 && activeSlide === 0;

  const isLastSlide =
    activePage === sections.length - 1 &&
    activeSlide === sections[activePage].slides.length - 1;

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

      <ProgressBar
        sections={sections}
        activePage={activePage}
        activeSlide={activeSlide}
      />
    </footer>
  );
}
