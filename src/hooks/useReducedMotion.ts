'use client';

import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { reducedFadeIn, reducedStagger } from '@/lib/motion';

export function useMotionSafe() {
  const prefersReduced = useFramerReducedMotion();

  return {
    prefersReduced,
    getVariants: (full: Variants, reduced?: Variants): Variants =>
      prefersReduced ? (reduced ?? reducedFadeIn) : full,
    getContainerVariants: (full: Variants, reduced?: Variants): Variants =>
      prefersReduced ? (reduced ?? reducedStagger) : full,
  };
}
