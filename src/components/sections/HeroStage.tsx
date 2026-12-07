"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ProductMockup } from "@/components/mockups/ProductMockup";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * 3D product stage under the hero headline.
 * - Enters tilted back in 3D, then flattens and scales up as you scroll (GSAP scrub).
 * - Floating side panels drift in depth with the pointer (Motion springs).
 */
export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });
  const leftX = useTransform(smx, (v) => v * -28);
  const leftY = useTransform(smy, (v) => v * -18);
  const rightX = useTransform(smx, (v) => v * 32);
  const rightY = useTransform(smy, (v) => v * 22);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // intro
        gsap.from("[data-stage]", { y: 120, opacity: 0, rotateX: 40, duration: 1.6, ease: "expo.out", delay: 0.5 });
        gsap.from("[data-float]", { opacity: 0, y: 60, duration: 1.4, ease: "expo.out", delay: 1, stagger: 0.15 });
        // scroll: flatten the stage
        gsap.fromTo(
          "[data-stage]",
          { rotateX: 24, scale: 0.9 },
          {
            rotateX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 15%", scrub: 1 },
          },
        );
        gsap.to("[data-float='left']", {
          yPercent: -40,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.to("[data-float='right']", {
          yPercent: -70,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.to("[data-glow]", {
          opacity: 1,
          scale: 1.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "center center", scrub: 1 },
        });
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="relative mx-auto mt-20 max-w-6xl [perspective:1600px]"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div
        data-glow
        aria-hidden
        className="absolute inset-x-[10%] -bottom-10 top-[20%] rounded-full bg-lime/25 opacity-40 blur-[120px]"
      />
      <div data-stage className="relative origin-[50%_100%] will-change-transform [transform-style:preserve-3d]">
        <ProductMockup kind="delivery" className="relative" />
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" aria-hidden />
      </div>

      <motion.div
        data-float="left"
        style={reduce ? undefined : { x: leftX, y: leftY }}
        className="absolute -left-6 top-[38%] hidden w-[300px] lg:block xl:-left-24"
      >
        <ProductMockup kind="orders" compact className="origin-right scale-[0.85] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)]" />
      </motion.div>
      <motion.div
        data-float="right"
        style={reduce ? undefined : { x: rightX, y: rightY }}
        className="absolute -right-6 top-[8%] hidden w-[290px] lg:block xl:-right-24"
      >
        <ProductMockup kind="vendors" compact className="origin-left scale-[0.85] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)]" />
      </motion.div>

      <motion.div
        data-float="chip"
        style={reduce ? undefined : { x: rightX, y: leftY }}
        className="absolute -top-6 left-[8%] hidden rounded-xl border border-lime/40 bg-lime px-4 py-3 text-ink shadow-xl sm:block"
      >
        <p className="font-mono text-[10px] uppercase tracking-wider text-ink/60">Trackify</p>
        <p className="mt-0.5 text-sm font-semibold">Order → doorstep, tracked</p>
      </motion.div>
      <motion.div
        data-float="chip"
        style={reduce ? undefined : { x: leftX, y: rightY }}
        className="absolute -bottom-6 right-[10%] hidden rounded-xl border border-white/10 bg-ink-700/90 px-4 py-3 text-white shadow-xl backdrop-blur sm:block"
      >
        <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">Integration</p>
        <p className="mt-0.5 flex items-center gap-2 text-sm font-medium">
          <span className="size-2 animate-pulse-dot rounded-full bg-lime" /> NimbusPost shipping sync
        </p>
      </motion.div>
    </div>
  );
}
