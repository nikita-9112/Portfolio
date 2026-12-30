
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";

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

export default function Navbar({
  sections,
  activePage,
  menuOpen,
  toggleMenu,
  navigateToSection,
}) {
  return (
    <header className="navbar">
      <button
        className="brand"
        onClick={() => navigateToSection(0)}
        aria-label="Go to Home"
      >
        Nikita<span>.</span>
      </button>

      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        {sections.map((section, index) => (
          <button
            key={section.id}
            className={`nav-link ${
              activePage === index ? "active" : ""
            }`}
            onClick={() => navigateToSection(index)}
          >
            {section.name}
          </button>
        ))}
      </nav>

      <div className="nav-right">
        <div className="social-links">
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

        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}
