
import { AnimatePresence, motion } from "motion/react";

const animationVariants = {
  slide: {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  },

  zoom: {
    enter: (direction) => ({
      scale: direction > 0 ? 0.75 : 1.25,
      opacity: 0,
    }),
    center: {
      scale: 1,
      opacity: 1,
    },
    exit: (direction) => ({
      scale: direction > 0 ? 1.25 : 0.75,
      opacity: 0,
    }),
  },

  flip: {
    enter: (direction) => ({
      rotateY: direction > 0 ? 90 : -90,
      opacity: 0,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      rotateY: direction > 0 ? -90 : 90,
      opacity: 0,
    }),
  },

  vertical: {
    enter: (direction) => ({
      y: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      y: direction > 0 ? -100 : 100,
      opacity: 0,
    }),
  },

  fade: {
    enter: {
      opacity: 0,
      scale: 0.95,
    },
    center: {
      opacity: 1,
      scale: 1,
    },
    exit: {
      opacity: 0,
      scale: 1.05,
    },
  },
};

export default function PageTransition({
  slide,
  direction,
  children,
}) {
  const animation =
    animationVariants[slide?.animation] || animationVariants.slide;

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={slide.title}
        className="page-content"
        custom={direction}
        variants={animation}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
