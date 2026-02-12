import type { Variants, Transition } from 'framer-motion';

/* ─── Motion Primitives ─── */

/** Pulse: data signal — subtle scale + opacity pulse */
export const pulse = {
  animate: {
    scale: [1, 1.02, 1],
    opacity: [0.8, 1, 0.8],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: 'easeInOut',
  } satisfies Transition,
};

/** Flow: transfer — smooth translate along path */
export const flowTransition: Transition = {
  duration: 1.2,
  ease: [0.25, 0.1, 0.25, 1],
};

/** Snap: decision — quick spring */
export const snapTransition: Transition = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
};

/* ─── Entrance Variants ─── */

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

/* ─── Stagger Containers ─── */

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

/* ─── Reduced Motion Fallbacks ─── */

export const reducedFadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.01 },
  },
};

export const reducedStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0 },
  },
};

/* ─── Hover Effects ─── */

export const hoverLift = {
  y: -3,
  transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
};

export const hoverScale = {
  scale: 1.02,
  transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
};

export const tapScale = {
  scale: 0.98,
};

/* ─── Viewport Detection Defaults ─── */

export const viewportOnce = {
  once: true,
  amount: 0.2,
};
