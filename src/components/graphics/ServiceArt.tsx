import { cn } from "@/lib/cn";

type Kind = "code" | "globe" | "cart" | "workflow" | "compass" | "smartphone";

/**
 * Small coded illustrations (no image files) that show what each service
 * produces — dashboards, sites, stores, flows, apps, roadmaps.
 */
export function ServiceArt({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative h-40 overflow-hidden rounded-xl bg-ink p-4 transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]",
        className,
      )}
    >
      <div className="grid-lines absolute inset-0 opacity-30" />
      <div className="relative h-full">{art[kind]}</div>
    </div>
  );
}

const bar = "rounded-full bg-white/15";

const art: Record<Kind, React.ReactNode> = {
  /* custom software → dashboard: KPI tiles + bar chart + table rows */
  code: (
    <div className="flex h-full gap-3">
      <div className="w-8 space-y-2 rounded-md bg-white/[0.06] p-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn("h-1.5 rounded-full", i === 1 ? "bg-lime" : "bg-white/20")} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          {["128", "₹4.2L", "96%"].map((v) => (
            <div key={v} className="rounded-md bg-white/[0.06] p-1.5">
              <div className={cn(bar, "h-1 w-6")} />
              <div className="mt-1 font-mono text-[10px] font-semibold text-white">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1.5 rounded-md bg-white/[0.06] p-2">
          {[40, 65, 45, 80, 60, 95, 75].map((h, i) => (
            <div key={i} className={cn("flex-1 rounded-sm", i === 5 ? "bg-lime" : "bg-white/25")} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  ),

  /* web → browser with hero + cards */
  globe: (
    <div className="flex h-full flex-col overflow-hidden rounded-md bg-white/[0.06]">
      <div className="flex items-center gap-1 border-b border-white/10 px-2 py-1.5">
        <span className="size-1.5 rounded-full bg-[#ff5f57]" />
        <span className="size-1.5 rounded-full bg-[#febc2e]" />
        <span className="size-1.5 rounded-full bg-[#28c840]" />
        <span className={cn(bar, "ml-2 h-1.5 w-20")} />
      </div>
      <div className="flex flex-1 gap-3 p-3">
        <div className="flex-1 space-y-1.5">
          <div className="h-2 w-4/5 rounded-full bg-white/70" />
          <div className="h-2 w-3/5 rounded-full bg-white/70" />
          <div className={cn(bar, "h-1 w-full")} />
          <div className={cn(bar, "h-1 w-4/5")} />
          <div className="mt-2 h-3.5 w-14 rounded-full bg-lime" />
        </div>
        <div className="w-2/5 rounded-md bg-gradient-to-br from-lime/70 to-lime/10" />
      </div>
    </div>
  ),

  /* e-commerce → product cards + cart badge */
  cart: (
    <div className="relative grid h-full grid-cols-3 gap-2">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex flex-col rounded-md bg-white/[0.06] p-1.5">
          <div className={cn("flex-1 rounded", i === 1 ? "bg-lime/80" : "bg-white/15")} />
          <div className={cn(bar, "mt-1.5 h-1 w-4/5")} />
          <div className="mt-1 font-mono text-[9px] text-white/80">₹{[499, 1299, 799][i]}</div>
        </div>
      ))}
      <div className="absolute -right-1 -top-1 flex items-center gap-1 rounded-full bg-lime px-2 py-0.5 font-mono text-[9px] font-semibold text-ink shadow-lg">
        +1 order
      </div>
    </div>
  ),

  /* automation → connected flow */
  workflow: (
    <svg viewBox="0 0 240 120" className="h-full w-full">
      <path d="M40 60 C80 60 80 25 120 25 M40 60 C80 60 80 95 120 95 M120 25 C160 25 160 60 200 60 M120 95 C160 95 160 60 200 60" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 4" />
      {[
        [40, 60, "Order"],
        [120, 25, "Pack"],
        [120, 95, "Invoice"],
        [200, 60, "Ship"],
      ].map(([x, y, t], i) => (
        <g key={t as string}>
          <rect x={(x as number) - 26} y={(y as number) - 11} width="52" height="22" rx="11" fill={i === 3 ? "#C6FF00" : "rgba(255,255,255,0.1)"} />
          <text x={x as number} y={(y as number) + 3.5} textAnchor="middle" fontSize="9" fontFamily="monospace" fill={i === 3 ? "#0A0A0A" : "rgba(255,255,255,0.85)"}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  ),

  /* consulting → roadmap / growth line */
  compass: (
    <svg viewBox="0 0 240 120" className="h-full w-full">
      {[30, 60, 90].map((y) => (
        <line key={y} x1="10" x2="230" y1={y} y2={y} stroke="rgba(255,255,255,0.08)" />
      ))}
      <path d="M15 100 L60 85 L100 90 L145 55 L185 48 L225 18" fill="none" stroke="#C6FF00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 100 L60 85 L100 90 L145 55 L185 48 L225 18 L225 120 L15 120Z" fill="url(#g)" opacity="0.35" />
      <defs>
        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#C6FF00" />
          <stop offset="1" stopColor="#C6FF00" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[
        [60, 85, "Plan"],
        [145, 55, "Build"],
        [225, 18, "Scale"],
      ].map(([x, y, t]) => (
        <g key={t as string}>
          <circle cx={x as number} cy={y as number} r="4" fill="#0A0A0A" stroke="#C6FF00" strokeWidth="2" />
          <text x={(x as number) - 4} y={(y as number) - 9} textAnchor="end" fontSize="9" fontFamily="monospace" fill="rgba(255,255,255,0.7)">
            {t}
          </text>
        </g>
      ))}
    </svg>
  ),

  /* apps → two phones */
  smartphone: (
    <div className="flex h-full items-end justify-center gap-3">
      {[0, 1].map((i) => (
        <div key={i} className={cn("w-[74px] rounded-[14px] border-2 border-white/20 bg-white/[0.06] p-1.5", i === 0 ? "h-[92%]" : "h-[78%]")}>
          <div className="mx-auto h-1 w-6 rounded-full bg-white/25" />
          <div className={cn("mt-2 h-8 rounded-md", i === 0 ? "bg-lime/80" : "bg-white/15")} />
          {[0, 1, 2].map((r) => (
            <div key={r} className="mt-1.5 flex items-center gap-1">
              <div className="size-2.5 rounded bg-white/20" />
              <div className={cn(bar, "h-1 flex-1")} />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};
