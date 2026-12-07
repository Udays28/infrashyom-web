"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, animate, motion } from "motion/react";

/** First-visit intro: logo + counter, then a curtain lifts. Once per session. */
export function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);

  useEffect(() => {
    // decided before first paint by the inline script in layout.tsx
    if (document.documentElement.classList.contains("intro-seen")) {
      const id = requestAnimationFrame(() => setShow(false));
      return () => cancelAnimationFrame(id);
    }
    document.documentElement.style.overflow = "hidden";
    const c = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => {
        try {
          sessionStorage.setItem("ish-intro", "1");
        } catch {}
        setShow(false);
        document.documentElement.style.overflow = "";
      },
    });
    return () => {
      c.stop();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          data-preloader
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink p-6 text-white sm:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="" width={48} height={44} priority />
            <span className="text-lg font-semibold tracking-tight">
              infra<span className="text-lime">shyom</span>
            </span>
          </div>
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-xs text-sm text-white/50">
              Engineering technology. <span className="accent text-lime">Empowering businesses.</span>
            </p>
            <span className="font-semibold leading-none tracking-[-0.06em] text-[clamp(5rem,16vw,14rem)] tabular-nums">
              {n}
              <span className="text-lime">%</span>
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
            <div className="h-full bg-lime" style={{ width: `${n}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
