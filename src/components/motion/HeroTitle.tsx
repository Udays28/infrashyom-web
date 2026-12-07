"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Page-title entrance: tips forward in 3D from a soft blur. */
export function HeroTitle({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="[perspective:1000px]">
      <motion.h1
        className={`origin-bottom ${className ?? ""}`}
        initial={reduce ? false : { opacity: 0, y: 60, rotateX: -35, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.h1>
    </div>
  );
}
