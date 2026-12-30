
import {
  FiExternalLink,
  FiGithub,
} from "react-icons/fi";

export default function Projects({ slide }) {
  const liveUrl = slide?.link || slide?.previewUrl;

  return (
    <div className="page-copy">
      {slide.eyebrow && (
        <span className="eyebrow">{slide?.eyebrow}</span>
      )}

      <h1>{slide.title}</h1>

      {slide.role && (
        <h2 className="hero-role">{slide?.role}</h2>
      )}

      {slide.description && (
        <p className="hero-description">
          {slide?.description}
        </p>
      )}

      {slide.tags?.length > 0 && (
        <div className="slide-tags">
          {slide?.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}

      <div className="hero-actions">
        {liveUrl && (
          <a
            className="primary-button"
            href={liveUrl}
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
      </div>
    </div>
  );
}
