"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * Custom cursor: a lime dot + trailing ring. Grows over links, and turns into a
 * labelled disc over elements with data-cursor="View case" (any label text).
 * Only on fine pointers without reduced motion.
 */
export function Cursor() {
  const enabled = useMediaQuery("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });
  const [mode, setMode] = useState<"default" | "link" | "label">("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setMode("label");
        setLabel(labelled.dataset.cursor ?? "");
      } else if (t?.closest("a, button, [role=tab], label, select, input, textarea, summary")) {
        setMode("link");
      } else setMode("default");
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = mode === "label" ? 104 : mode === "link" ? 54 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[80]" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div
        className="fixed left-0 top-0 grid place-items-center rounded-full"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: size,
          height: size,
          backgroundColor: mode === "label" ? "rgba(198,255,0,1)" : "rgba(198,255,0,0)",
          borderColor: mode === "label" ? "rgba(198,255,0,0)" : "rgba(198,255,0,0.7)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <span className="absolute inset-0 rounded-full border border-[inherit]" style={{ borderColor: "inherit" }} />
        <AnimatePresence>
          {mode === "label" && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex items-center gap-1 text-[12px] font-semibold uppercase tracking-wider text-ink"
            >
              {label} <ArrowUpRight className="size-3.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="fixed left-0 top-0 size-1.5 rounded-full bg-lime mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%", opacity: mode === "label" ? 0 : 1 }}
      />
    </div>
  );
}
