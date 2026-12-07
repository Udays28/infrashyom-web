"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { processSteps } from "@/content/company";
import { cn } from "@/lib/cn";

/** What the client does at each step, so the process reads like a two-person job. */
const yourPart = [
  "Tell us how your day really goes. The messy version.",
  "Read the plan. Say yes, no, or “what about this?”",
  "Click around the prototype. Point at what feels off.",
  "Watch the demos. Tell us early, change is cheap now.",
  "Try your best to break it. Seriously.",
  "Press the launch button with us. Chai on us.",
  "Call us when something's on your mind. We pick up.",
];

const colors = ["#7dd3fc", "#fcd34d", "#f9a8d4", "#86efac", "#fdba74", "#a5b4fc", "#c6ff00"];

/** The seven steps as a checklist that ticks itself off as you scroll. */
export function ProcessChecklist() {
  const [reached, setReached] = useState(-1);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = Number((e.target as HTMLElement).dataset.i);
          if (e.isIntersecting) setReached((r) => Math.max(r, i));
          else if (e.boundingClientRect.top > 0) setReached((r) => Math.min(r, i - 1));
        }
      },
      { rootMargin: "0px 0px -55% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const done = reached + 1;
  const total = processSteps.length;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
      {/* the progress card */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 -rotate-1 rounded-[1.75rem] border-[1.5px] border-ink bg-white p-7 shadow-[7px_7px_0_0_#0a0a0a]">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink/45">Your project</p>
          <p className="mt-2 font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.05em]">
            {done}
            <span className="text-ink/25">/{total}</span>
          </p>
          <div className="mt-4 h-3 overflow-hidden rounded-full border-[1.5px] border-ink bg-paper">
            <div className="h-full bg-lime transition-[width] duration-700 ease-out" style={{ width: `${(done / total) * 100}%` }} />
          </div>
          <ul className="mt-6 space-y-2.5">
            {processSteps.map((s, i) => {
              const on = i <= reached;
              return (
                <li key={s.n} className="flex items-center gap-3 text-[14px]">
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] transition-all duration-300",
                      on ? "scale-100 border-ink bg-lime" : "border-ink/20 bg-white",
                    )}
                  >
                    {on && <Check className="size-3.5" strokeWidth={3} aria-hidden />}
                  </span>
                  <span className={cn("font-semibold transition-colors", on ? "text-ink line-through decoration-lime-600 decoration-2" : "text-ink/45")}>{s.title}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 border-t-[1.5px] border-dashed border-ink/20 pt-4 text-[13px] text-ink/55">
            {done === total ? "All done. And we're still here." : "Keep scrolling. We'll tick them off."}
          </p>
        </div>
      </aside>

      {/* the steps */}
      <ol className="space-y-8 sm:space-y-10">
        {processSteps.map((s, i) => {
          const on = i <= reached;
          return (
            <li
              key={s.n}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              className={cn(
                "relative rounded-[1.75rem] border-[1.5px] border-ink bg-white p-6 transition-all duration-500 sm:p-9",
                on ? "shadow-[7px_7px_0_0_#0a0a0a]" : "shadow-[3px_3px_0_0_rgba(10,10,10,0.25)]",
              )}
            >
              <div className="flex items-start gap-4 sm:gap-6">
                <span
                  className="grid size-14 shrink-0 place-items-center rounded-2xl border-[1.5px] border-ink font-display text-[18px] font-extrabold sm:size-16 sm:text-[20px]"
                  style={{ backgroundColor: colors[i % colors.length] }}
                >
                  {s.n}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">{s.title}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink/65">{s.body}</p>
                </div>
                {/* the tick */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute -right-3 -top-3 grid size-11 place-items-center rounded-full border-[1.5px] border-ink bg-lime transition-all duration-500",
                    on ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-45 opacity-0",
                  )}
                >
                  <Check className="size-5" strokeWidth={3} />
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:ml-[88px] md:grid-cols-2">
                <div className="rounded-2xl bg-paper p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/45">We hand you</p>
                  <ul className="mt-2 space-y-1.5">
                    {s.outputs.map((o) => (
                      <li key={o} className="flex items-center gap-2 text-[14px] font-semibold">
                        <span className="size-1.5 shrink-0 rounded-full bg-ink" /> {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="-rotate-1 rounded-2xl border-[1.5px] border-ink bg-[#fff3a8] p-4 shadow-[3px_3px_0_0_#0a0a0a]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/55">Your part</p>
                  <p className="mt-2 text-[15px] font-semibold leading-snug">{yourPart[i]}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
