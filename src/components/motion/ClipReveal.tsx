"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Container unmasks from an inset clip as it enters the viewport. */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 40%"] });
  const inset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const clipPath = useTransform(inset, (v) => `inset(${v}% ${v * 0.7}% 0% ${v * 0.7}% round 1rem)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} style={{ clipPath }} className={className}>
      <motion.div style={{ scale }} className="h-full w-full origin-top">
        {children}
      </motion.div>
    </motion.div>
  );
}
