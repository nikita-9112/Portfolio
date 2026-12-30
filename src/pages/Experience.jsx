
import { FiArrowRight, FiBriefcase } from "react-icons/fi";

export default function Experience({ slide, step }) {
  return (
    <div className="page-copy">
      <span className="eyebrow">{slide.eyebrow}</span>

      <div className="experience-icon">
        <FiBriefcase />
      </div>

      <h1>{slide.title}</h1>

      <h2 className="hero-role">{slide.role}</h2>

      <p className="hero-description">
        {slide.description}
      </p>

      {slide.tags?.length > 0 && (
        <div className="slide-tags">
          {slide.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}

      <div className="hero-actions">
        <button
          className="primary-button"
          onClick={() => step(1)}
        >
          Next <FiArrowRight />
        </button>
      </div>
    </div>
  );
}
