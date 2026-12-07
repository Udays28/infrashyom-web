"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Page-title entrance: a short fade-up. */
export function HeroTitle({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div>
      <motion.h1
        className={className}
        initial={reduce ? false : { opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.h1>
    </div>
  );
}
