"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Coffee, Hammer, HeartHandshake, Rocket, Scooter, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Stop = { icon: LucideIcon; tag: string; title: string; body: string; x: number; y: number };

/* Road drawn on a 1200 × 620 canvas; stops sit on its bends. */
const ROAD = "M60 400 C 220 400 300 220 460 220 S 620 400 780 400 S 940 220 1100 220 L 1160 220";
const W = 1200;
const H = 620;

const stops: Stop[] = [
  { icon: Coffee, tag: "Day 1", title: "Chai & chat", body: "Tell us how things run today. On a call, on WhatsApp, or over chai.", x: 60, y: 400 },
  { icon: Hammer, tag: "Every week", title: "Show, don't tell", body: "We build in small pieces and show you working software every week.", x: 460, y: 220 },
  { icon: Rocket, tag: "Launch day", title: "We go live together", body: "Your team gets trained, and we fix the small stuff fast.", x: 780, y: 400 },
  { icon: HeartHandshake, tag: "Forever", title: "Still here", body: "Fixes, improvements and new features, long after launch.", x: 1100, y: 220 },
];

function Card({ s, i, on }: { s: Stop; i: number; on?: boolean }) {
  return (
    <div
      className={cn(
        "stop-card w-full rounded-2xl border-[1.5px] border-ink bg-white p-5 lg:w-[250px]",
        on && "shadow-[5px_5px_0_0_#0a0a0a]",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            "stop-icon grid size-11 place-items-center rounded-xl border-[1.5px] border-ink",
            on ? "bg-lime" : "bg-paper",
          )}
        >
          <s.icon className="size-5" strokeWidth={2} aria-hidden />
        </span>
        <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-lime">{s.tag}</span>
      </div>
      <h3 className="mt-4 text-[22px] font-extrabold tracking-[-0.03em]">
        <span className="mr-1.5 text-ink/30">{i + 1}.</span>
        {s.title}
      </h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-ink/65">{s.body}</p>
    </div>
  );
}

/** "How it works" as a road: scroll moves a scooter from the first chat to forever. */
export function ProcessRoad() {
  const wrap = useRef<HTMLDivElement>(null);
  const road = useRef<SVGPathElement>(null);
  const rider = useRef<SVGGElement>(null);
  const stopAt = useRef<number[]>([]);
  const stopEls = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 0.7", "end 0.65"] });
  const progress = useTransform(scrollYProgress, (v) => (reduce ? 1 : Math.min(1, Math.max(0, v))));
  const fillY = useTransform(progress, (v) => `calc((100% - 48px) * ${v})`);
  const riderTop = useTransform(progress, (v) => `calc(24px + (100% - 48px) * ${v})`);

  const place = (v: number) => {
    const path = road.current;
    if (!path) return;
    const len = path.getTotalLength();
    const p = path.getPointAtLength(len * v);
    rider.current?.setAttribute("transform", `translate(${p.x} ${p.y})`);
    stopEls.current.forEach((el, i) => el?.classList.toggle("is-on", v >= (stopAt.current[i] ?? 1) - 0.01));
  };

  // where along the road each stop sits (0..1)
  useEffect(() => {
    const path = road.current;
    if (!path) return;
    const len = path.getTotalLength();
    stopAt.current = stops.map((s) => {
      let best = 0;
      let bestD = Infinity;
      for (let l = 0; l <= len; l += 4) {
        const p = path.getPointAtLength(l);
        const d = (p.x - s.x) ** 2 + (p.y - s.y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = l / len;
        }
      }
      return best;
    });
    place(progress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(progress, "change", place);

  return (
    <div ref={wrap} className="mt-14">
      {/* desktop: a winding road */}
      <div className="relative mx-auto hidden max-w-[1200px] lg:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <path d={ROAD} fill="none" stroke="#0a0a0a" strokeOpacity={0.12} strokeWidth={34} strokeLinecap="round" />
          <path d={ROAD} fill="none" stroke="#0a0a0a" strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="10 12" strokeLinecap="round" />
          <motion.path
            ref={road}
            d={ROAD}
            fill="none"
            stroke="#c6ff00"
            strokeWidth={14}
            strokeLinecap="round"
            style={{ pathLength: progress }}
          />
          {stops.map((s) => (
            <circle key={s.title} cx={s.x} cy={s.y} r={13} fill="#fff" stroke="#0a0a0a" strokeWidth={3} />
          ))}
          <g ref={rider}>
            <circle r={30} fill="#0a0a0a" />
            <circle r={30} fill="none" stroke="#c6ff00" strokeWidth={3} />
            <g transform="translate(-15 -15)" color="#c6ff00">
              <Scooter width={30} height={30} strokeWidth={2.2} />
            </g>
          </g>
        </svg>

        {stops.map((s, i) => {
          const above = s.y < H / 2;
          const shiftX = i === 0 ? "-12%" : i === stops.length - 1 ? "-88%" : "-50%";
          return (
            <div
              key={s.title}
              ref={(el) => {
                stopEls.current[i] = el;
              }}
              className="road-stop absolute"
              style={{
                left: `${(s.x / W) * 100}%`,
                top: `${(s.y / H) * 100}%`,
                transform: `translate(${shiftX}, ${above ? "calc(-100% - 34px)" : "34px"})`,
              }}
            >
              <Card s={s} i={i} />
            </div>
          );
        })}
      </div>

      {/* phones & tablets: a straight road down the page */}
      <div className="relative mx-auto max-w-md lg:hidden">
        <div aria-hidden className="absolute bottom-6 left-[22px] top-6 w-[6px] rounded-full bg-ink/10" />
        <motion.div aria-hidden className="absolute left-[22px] top-6 w-[6px] origin-top rounded-full bg-lime" style={{ height: fillY }} />
        <motion.div
          aria-hidden
          className="absolute left-[25px] z-10 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-lime bg-ink text-lime"
          style={{ top: riderTop }}
        >
          <Scooter className="size-5" strokeWidth={2.2} />
        </motion.div>
        <ol className="space-y-6">
          {stops.map((s, i) => (
            <li key={s.title} className="relative pl-16">
              <span aria-hidden className="absolute left-[14px] top-7 size-[22px] rounded-full border-[3px] border-ink bg-white" />
              <Card s={s} i={i} on />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
