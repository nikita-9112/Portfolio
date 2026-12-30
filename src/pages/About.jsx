
import { FiArrowRight } from "react-icons/fi";

export default function About({ slide, step }) {
  return (
    <div className="page-copy">
      <span className="eyebrow">{slide.eyebrow}</span>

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
          Discover More <FiArrowRight />
        </button>
      </div>
    </div>
  );
}
