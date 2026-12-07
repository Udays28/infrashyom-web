"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Oversized text rows that slide in opposite directions as you scroll. */
export function ScrollMarquee({ rows, className }: { rows: string[][]; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
          gsap.fromTo(
            row,
            { xPercent: i % 2 ? -25 : 0 },
            {
              xPercent: i % 2 ? 0 : -25,
              ease: "none",
              scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
            },
          );
        });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className={cn("overflow-hidden py-6", className)} aria-hidden>
      {rows.map((row, i) => (
        <div key={i} data-row className="flex w-max gap-10 whitespace-nowrap py-2">
          {[...row, ...row, ...row].map((w, j) => (
            <span key={j} className="flex items-center gap-10 text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-none tracking-[-0.05em]">
              <span className={j % 2 ? "text-transparent [-webkit-text-stroke:1.5px_currentColor] opacity-40" : ""}>{w}</span>
              <span className="size-4 rounded-full bg-lime sm:size-6" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
