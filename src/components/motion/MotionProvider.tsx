"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Wraps the whole site once (see layout.tsx).
 *  - LazyMotion loads only the small "domAnimation" feature set, which keeps the
 *    JavaScript light for visitors on mobile data. Use `m.div`, not `motion.div`.
 *  - reducedMotion="user" turns movement off for people who have "reduce
 *    motion" enabled on their phone.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
