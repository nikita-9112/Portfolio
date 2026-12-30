
import { FiExternalLink } from "react-icons/fi";

export default function ProjectPreview({ slide }) {
  if (!slide?.previewUrl) return null;

  return (
    <div className="project-preview-wrapper">
      <div className="project-browser-bar">
        <div className="browser-dots">
          <span />
          <span />
          <span />
        </div>

        <div className="browser-url">
          {slide.previewUrl.replace(/^https?:\/\//, "")}
        </div>

        <FiExternalLink />
      </div>

      <div className="project-iframe-container">
        <iframe
          src={slide.previewUrl}
          title={`${slide.title} live preview`}
          loading="lazy"
        />

        <a
          href={slide.link}
          target="_blank"
          rel="noopener noreferrer"
          className="preview-visit-button"
        >
          Visit Live Website
          <FiExternalLink />
        </a>
      </div>
    </div>
  );
}
