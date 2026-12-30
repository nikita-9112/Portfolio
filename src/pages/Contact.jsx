
import {
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Contact({ slide }) {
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
        <a
          className="primary-button"
          href="mailto:nikitaa9112@gmail.com"
        >
          Let's Talk <FiMail />
        </a>

        <a
          className="secondary-button"
          href="https://www.linkedin.com/in/nikitaa9112"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn <FiArrowUpRight />
        </a>

        <a
          className="secondary-button"
          href="https://github.com/nikita-9112"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub /> GitHub
        </a>
      </div>
    </div>
  );
}
