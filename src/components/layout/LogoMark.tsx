import { cn } from "@/lib/cn";

/** The scribble that straightens into a line and lands on a lime "live" dot: messy operations → a running system. */
export const LOGO_PATH = "M5 28 C9 6 20 6 14 22 C10 32 22 30 22 18 C22 8 30 8 30 18 C30 24 34 20 40 20 L50 20";

export function LogoMark({ className, draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg viewBox="0 0 64 40" className={cn("h-auto", className)} aria-hidden focusable="false">
      <path
        d={LOGO_PATH}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={draw ? "logo-draw" : undefined}
      />
      <circle cx="55" cy="20" r="5.5" className={cn("fill-lime", draw && "logo-dot")} />
    </svg>
  );
}
