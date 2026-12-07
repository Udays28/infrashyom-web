"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";

const fmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
const now = () => fmt.format(new Date()).toLowerCase();
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
};

/** Live time in Bhopal; renders nothing until the browser knows the time. */
export function BhopalClock({ timeClassName = "text-white" }: { timeClassName?: string }) {
  const time = useSyncExternalStore(subscribe, now, () => "");
  if (!time) return null;
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-lime" />
      </span>
      <span>
        <span className={`font-semibold ${timeClassName}`}>{time}</span> in Bhopal right now
      </span>
    </span>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex w-fit items-center gap-2 rounded-full bg-lime px-5 py-3 text-[14px] font-bold text-ink transition-transform hover:-translate-y-0.5"
    >
      Back to top <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
    </button>
  );
}
