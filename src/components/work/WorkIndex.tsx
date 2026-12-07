"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

/**
 * Quiet, editorial project index. One row per project; on desktop a single
 * screenshot preview follows the pointer while a row is hovered.
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 28 });
  const sy = useSpring(y, { stiffness: 220, damping: 28 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onPointerLeave={() => setHover(null)}
    >
      <ul className="border-t border-white/10">
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-white/10">
            <Link
              href={`/work/${p.slug}`}
              onPointerEnter={() => setHover(i)}
              className={cn(
                "group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 py-6 transition-opacity duration-300 sm:gap-x-8 sm:py-8 lg:grid-cols-[3rem_1fr_14rem_10rem_auto]",
                hover !== null && hover !== i && "lg:opacity-35",
              )}
            >
              {/* mobile thumbnail */}
              <span className="relative aspect-[4/3] w-20 overflow-hidden rounded-lg bg-ink-800 lg:hidden">
                <Image src={`/work/${p.slug}.webp`} alt="" fill sizes="80px" className="object-cover object-top" />
              </span>
              <span className="hidden font-mono text-[12px] text-white/35 lg:block">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="block truncate text-xl font-medium tracking-[-0.02em] text-white transition-transform duration-500 ease-out-expo sm:text-2xl lg:text-[2rem] lg:group-hover:translate-x-2">
                  {p.name.split(" · ")[0]}
                </span>
                <span className="mt-1 block text-[13px] text-white/45 lg:hidden">{p.industry.split(" · ")[0]}</span>
              </span>
              <span className="hidden text-[14px] text-white/50 lg:block">{p.industry.split(" · ")[0]}</span>
              <span className="hidden truncate text-[14px] text-white/40 lg:block">{p.platform}</span>
              <span className="grid size-10 place-items-center rounded-full border border-white/15 text-white/60 transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* pointer-follow preview (desktop, fine pointer only) */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:pointer-fine:block"
          style={{ x: sx, y: sy }}
        >
          <AnimatePresence>
            {hover !== null && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
                style={{ width: 360, aspectRatio: "16 / 10" }}
              >
                {projects.map((p, i) => (
                  <Image
                    key={p.slug}
                    src={`/work/${p.slug}.webp`}
                    alt=""
                    fill
                    sizes="360px"
                    className={cn("object-cover object-top transition-opacity duration-300", hover === i ? "opacity-100" : "opacity-0")}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
