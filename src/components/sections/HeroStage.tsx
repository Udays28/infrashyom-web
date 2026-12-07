"use client";

import { motion, useReducedMotion } from "motion/react";
import { ProductMockup } from "@/components/mockups/ProductMockup";

const ease = [0.16, 1, 0.3, 1] as const;

/** Product stage under the hero headline: one light fade-up on load, no scroll or pointer work. */
export function HeroStage() {
  const reduce = useReducedMotion();
  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } };

  return (
    <div className="relative mx-auto mt-20 max-w-6xl">
      <div
        aria-hidden
        className="absolute inset-x-[10%] -bottom-10 top-[20%] bg-radial from-lime/15 to-transparent to-70%"
      />
      <motion.div {...enter(0.3)} className="relative">
        <ProductMockup kind="delivery" className="relative" />
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" aria-hidden />
      </motion.div>

      <motion.div {...enter(0.55)} className="absolute -left-6 top-[38%] hidden w-[300px] lg:block xl:-left-24">
        <ProductMockup kind="orders" compact className="origin-right scale-[0.85] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]" />
      </motion.div>
      <motion.div {...enter(0.65)} className="absolute -right-6 top-[8%] hidden w-[290px] lg:block xl:-right-24">
        <ProductMockup kind="vendors" compact className="origin-left scale-[0.85] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]" />
      </motion.div>

      <motion.div
        {...enter(0.75)}
        className="absolute -top-6 left-[8%] hidden rounded-xl border border-lime/40 bg-lime px-4 py-3 text-ink shadow-xl sm:block"
      >
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink/60">Trackify</p>
        <p className="mt-0.5 text-sm font-semibold">Order → doorstep, tracked</p>
      </motion.div>
      <motion.div
        {...enter(0.85)}
        className="absolute -bottom-6 right-[10%] hidden rounded-xl border border-white/10 bg-ink-700 px-4 py-3 text-white shadow-xl sm:block"
      >
        <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">Integration</p>
        <p className="mt-0.5 flex items-center gap-2 text-sm font-medium">
          <span className="size-2 rounded-full bg-lime" /> NimbusPost shipping sync
        </p>
      </motion.div>
    </div>
  );
}
