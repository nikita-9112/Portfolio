
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

import {
  FiArrowRight,
  FiDownload,
} from "react-icons/fi";

const socialLinks = [
  {
    icon: FaGithub,
    url: "https://github.com/nikita-9112",
    label: "GitHub",
  },
  {
    icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/nikitaa9112",
    label: "LinkedIn",
  },
  {
    icon: FaEnvelope,
    url: "mailto:nikitaa9112@gmail.com",
    label: "Email",
  },
];

export default function Home({ slide, step }) {
  return (
    <div className="hero-copy">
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
          Explore More <FiArrowRight />
        </button>

        <a
          className="secondary-button"
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume <FiDownload />
        </a>
      </div>

      <div className="social-links home-social-links">
        {socialLinks.map(({ icon: Icon, url, label }) => (
          <a
            key={label}
            href={url}
            target={url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
          >
            <Icon />
          </a>
        ))}
      </div>
    </div>
  );
}
