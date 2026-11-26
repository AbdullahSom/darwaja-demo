"use client";

import { m, type Variants } from "motion/react";
import type { ReactNode } from "react";

// A soft "ease-out" curve: quick start, gentle landing.
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const viewport = { once: true, amount: 0.25 } as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before starting. */
  delay?: number;
  /** Pixels to travel upward while fading in. */
  y?: number;
  /** Start slightly smaller (e.g. 0.95) and grow to full size. */
  scale?: number;
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  scale = 1,
}: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </m.div>
  );
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

interface StaggerProps {
  children: ReactNode;
  className?: string;
  role?: string;
}

/** Parent for a group. Its <StaggerItem> children appear one after another. */
export function Stagger({ children, className, role }: StaggerProps) {
  return (
    <m.div
      className={className}
      role={role}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({ children, className, role }: StaggerProps) {
  return (
    <m.div className={className} role={role} variants={item}>
      {children}
    </m.div>
  );
}
