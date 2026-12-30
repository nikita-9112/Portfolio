
import { useCallback, useEffect, useRef, useState } from "react";
import { sections } from "../data/sections";

export default function useSlideNavigation() {
  const [activePage, setActivePage] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);

  const wheelLock = useRef(false);
  const touchStart = useRef(null);
  const positionRef = useRef({ page: 0, slide: 0 });

  const step = useCallback((moveDirection) => {
    if (wheelLock.current) return;

    const { page, slide } = positionRef.current;
    const currentSection = sections[page];

    let nextPage = page;
    let nextSlide = slide;

    if (moveDirection > 0) {
      if (slide < currentSection.slides.length - 1) {
        nextSlide++;
      } else if (page < sections.length - 1) {
        nextPage++;
        nextSlide = 0;
      }
    } else {
      if (slide > 0) {
        nextSlide--;
      } else if (page > 0) {
        nextPage--;
        nextSlide = sections[nextPage].slides.length - 1;
      }
    }

    if (nextPage === page && nextSlide === slide) return;

    wheelLock.current = true;

    positionRef.current = {
      page: nextPage,
      slide: nextSlide,
    };

    setDirection(moveDirection);
    setActivePage(nextPage);
    setActiveSlide(nextSlide);
    setMenuOpen(false);

    setTimeout(() => {
      wheelLock.current = false;
    }, 750);
  }, []);

  // Navigate to a section
  const navigateToSection = useCallback((index) => {
    if (index < 0 || index >= sections.length) return;
    if (wheelLock.current) return;

    const currentPage = positionRef.current.page;

    if (index === currentPage) {
      setMenuOpen(false);
      return;
    }

    const moveDirection = index > currentPage ? 1 : -1;

    wheelLock.current = true;

    positionRef.current = {
      page: index,
      slide: 0,
    };

    setDirection(moveDirection);
    setActivePage(index);
    setActiveSlide(0);
    setMenuOpen(false);

    setTimeout(() => {
      wheelLock.current = false;
    }, 750);
  }, []);

  // Navigate directly to a particular slide
  const navigateToSlide = useCallback((pageIndex, slideIndex) => {
    if (wheelLock.current) return;

    if (
      pageIndex < 0 ||
      pageIndex >= sections.length ||
      slideIndex < 0 ||
      slideIndex >= sections[pageIndex].slides.length
    ) {
      return;
    }

    const current = positionRef.current;

    if (
      current.page === pageIndex &&
      current.slide === slideIndex
    ) {
      return;
    }

    const moveDirection =
      pageIndex > current.page ||
      (pageIndex === current.page && slideIndex > current.slide)
        ? 1
        : -1;

    wheelLock.current = true;

    positionRef.current = {
      page: pageIndex,
      slide: slideIndex,
    };

    setDirection(moveDirection);
    setActivePage(pageIndex);
    setActiveSlide(slideIndex);
    setMenuOpen(false);

    setTimeout(() => {
      wheelLock.current = false;
    }, 750);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }

      if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }

      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [step]);

  // Mouse wheel navigation
  useEffect(() => {
    let wheelDelta = 0;

    const handleWheel = (event) => {
      event.preventDefault();

      if (wheelLock.current) return;

      wheelDelta += event.deltaY;

      if (Math.abs(wheelDelta) < 40) return;

      const moveDirection = wheelDelta > 0 ? 1 : -1;

      wheelDelta = 0;
      step(moveDirection);
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [step]);

  // Mobile touch navigation
  useEffect(() => {
    const handleTouchStart = (event) => {
      touchStart.current = event.touches[0].clientY;
    };

    const handleTouchEnd = (event) => {
      if (touchStart.current === null) return;

      const touchEnd = event.changedTouches[0].clientY;
      const difference = touchStart.current - touchEnd;

      if (Math.abs(difference) > 55) {
        step(difference > 0 ? 1 : -1);
      }

      touchStart.current = null;
    };

    window.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });

    window.addEventListener("touchend", handleTouchEnd, {
      passive: true,
    });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [step]);

  const toggleMenu = useCallback(() => {
    setMenuOpen((previous) => !previous);
  }, []);

  return {
    activePage,
    activeSlide,
    direction,
    menuOpen,
    setMenuOpen,
    toggleMenu,
    step,
    navigateToSection,
    navigateToSlide,
  };
}
