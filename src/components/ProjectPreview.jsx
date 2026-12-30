
import { useEffect, useState } from "react";
import { FiExternalLink, FiGlobe } from "react-icons/fi";
import { motion, AnimatePresence } from "motion/react";

export default function ProjectPreview({ slide }) {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (!slide?.previewUrl) {
      setStatus("unavailable");
      return;
    }

    setStatus("loading");

    const timeout = setTimeout(() => {
      setStatus((current) =>
        current === "loading" ? "delayed" : current
      );
    }, 20000);

    return () => clearTimeout(timeout);
  }, [slide?.previewUrl]);

  const handleLoad = () => {
    setStatus("loaded");
  };

  const showFallback =
    !slide?.previewUrl || status === "delayed";

  return (
    <motion.div
      className="project-preview-wrapper"
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="project-browser-bar">
        <div className="browser-dots">
          <span />
          <span />
          <span />
        </div>

        <div className="browser-url">
          {slide.previewUrl
            ? slide.previewUrl.replace(/^https?:\/\//, "")
            : "Live preview unavailable"}
        </div>

        <FiExternalLink />
      </div>

      <div className="project-iframe-container">

        {slide.previewUrl && (
          <iframe
            key={slide.previewUrl}
            src={slide.previewUrl}
            title={`${slide.title} live preview`}
            loading="lazy"
            onLoad={handleLoad}
          />
        )}

        <AnimatePresence>
          {status === "loading" && (
            <motion.div
              className="preview-loading"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="preview-loader" />
              <span>Waking up {slide.title}...</span>
              <small>Loading live project preview</small>
            </motion.div>
          )}

          {showFallback && (
            <motion.div
              className="preview-fallback"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="fallback-icon">
                <FiGlobe />
              </div>

              <span className="fallback-eyebrow">
                LIVE PREVIEW
              </span>

              <h3>{slide.title}</h3>

              <p>
                The live preview is taking longer than expected.
                You can still explore the project directly.
              </p>

              {slide.link && (
                <a
                  href={slide.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fallback-button"
                >
                  Open Live Website
                  <FiExternalLink />
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {status === "loaded" && slide.link && (
          <a
            href={slide.link}
            target="_blank"
            rel="noopener noreferrer"
            className="preview-visit-button"
          >
            Visit Live Website
            <FiExternalLink />
          </a>
        )}
      </div>
    </motion.div>
  );
}
