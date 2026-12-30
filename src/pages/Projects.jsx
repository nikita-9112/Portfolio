
import {
  FiExternalLink,
  FiGithub,
  FiArrowRight,
} from "react-icons/fi";

export default function Projects({ slide, step }) {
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
        {slide.link && (
          <a
            className="primary-button"
            href={slide.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live Demo <FiExternalLink />
          </a>
        )}

        {slide.github && (
          <a
            className="secondary-button"
            href={slide.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <FiGithub />
          </a>
        )}

        {!slide.link && !slide.github && (
          <button
            className="primary-button"
            onClick={() => step(1)}
          >
            Explore More <FiArrowRight />
          </button>
        )}
      </div>
    </div>
  );
}
