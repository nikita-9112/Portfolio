
export default function ProgressBar({
  sections,
  activePage,
  activeSlide,
}) {
  const totalSlides = sections.reduce(
    (total, section) => total + section.slides.length,
    0
  );

  const completedSlides = sections
    .slice(0, activePage)
    .reduce(
      (total, section) => total + section.slides.length,
      0
    ) + activeSlide + 1;

  const overallProgress = (completedSlides / totalSlides) * 100;

  const currentSection = sections[activePage];

  const sectionProgress =
    ((activeSlide + 1) / currentSection.slides.length) * 100;

  return (
    <div className="slide-progress">
      <div className="progress-label">
        <span>
          {String(completedSlides).padStart(2, "0")} /{" "}
          {String(totalSlides).padStart(2, "0")}
        </span>

        <span>
          {String(activeSlide + 1).padStart(2, "0")} /{" "}
          {String(currentSection.slides.length).padStart(2, "0")}
        </span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${overallProgress}%` }}
        />
      </div>

      <div className="section-progress-track">
        <div
          className="section-progress-fill"
          style={{ width: `${sectionProgress}%` }}
        />
      </div>
    </div>
  );
}
