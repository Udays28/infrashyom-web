"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Part = { text: string; className?: string } | "br";

/**
 * Word-by-word 3D reveal: each word rises and rotates in from below,
 * masked by its own line box. Accessible text is kept intact via aria-label.
 */
export function SplitReveal({
  parts,
  as: Tag = "h1",
  className,
  delay = 0,
  stagger = 0.06,
}: {
  parts: Part[];
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const label = parts.map((p) => (p === "br" ? " " : p.text)).join(" ").replace(/\s+/g, " ").trim();
  let i = 0;
  const words: ReactNode[] = [];
  parts.forEach((p, pi) => {
    if (p === "br") {
      words.push(<br key={`br-${pi}`} />);
      return;
    }
    p.text.split(" ").filter(Boolean).forEach((w, wi) => {
      const idx = i++;
      words.push(
        <span key={`${pi}-${wi}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom [perspective:800px]">
          <motion.span
            className={`inline-block origin-bottom ${p.className ?? ""}`}
            initial={reduce ? false : { y: "110%", rotateX: -70, opacity: 0 }}
            animate={{ y: "0%", rotateX: 0, opacity: 1 }}
            transition={{ duration: 1.1, delay: delay + idx * stagger, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
          </motion.span>
          {" "}
        </span>,
      );
    });
  });
  return (
    <Tag className={className} aria-label={label}>
      <span aria-hidden>{words}</span>
    </Tag>
  );
}
