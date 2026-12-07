"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Step = { n: string; title: string; body: string; outputs: readonly string[] };

/** Desktop: section pins and steps scroll horizontally. Mobile / reduced motion: vertical list. */
export function PinnedProcess({ steps }: { steps: readonly Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: 1 },
        });
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
          gsap.from(el.querySelector("[data-num]"), {
            yPercent: 60,
            opacity: 0,
            ease: "none",
            scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 90%", end: "left 50%", scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="dark-surface relative overflow-hidden bg-ink text-white lg:flex lg:h-screen lg:flex-col lg:justify-center">
      <div className="container-x pt-24 lg:pt-0">
        <p className="eyebrow text-lime"><span className="size-1.5 rounded-full bg-lime" /> How we work</p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl text-h2 font-semibold">Seven steps from idea to impact</h2>
          <div className="hidden h-px w-64 overflow-hidden bg-white/10 lg:block">
            <div data-progress className="h-full origin-left scale-x-0 bg-lime" />
          </div>
        </div>
      </div>
      <ol ref={track} className="container-x mt-14 grid gap-4 pb-24 lg:mx-0 lg:flex lg:w-max lg:max-w-none lg:gap-6 lg:pb-0 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">
        {steps.map((s) => (
          <li
            key={s.n}
            data-step
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-ink-800 p-8 transition-colors hover:border-lime/40 lg:h-[46vh] lg:min-h-[340px] lg:w-[400px]"
          >
            <span
              data-num
              aria-hidden
              className="pointer-events-none absolute -right-4 -top-8 text-[9rem] font-semibold leading-none tracking-[-0.08em] text-white/[0.04] transition-colors group-hover:text-lime/10"
            >
              {s.n}
            </span>
            <div>
              <span className="font-mono text-[12px] text-lime">{s.n}</span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/55">{s.body}</p>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {s.outputs.map((o) => (
                <li key={o} className="rounded-full border border-white/10 px-3 py-1 text-[12px] text-white/65">{o}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
