"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

/** Vertical rail that fills in lime as the parent list scrolls by. */
export function DrawLine({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  return (
    <span ref={ref} aria-hidden className={`absolute w-px bg-ink/10 ${className ?? ""}`}>
      <motion.span style={{ scaleY }} className="absolute inset-0 origin-top bg-lime-600" />
    </span>
  );
}
