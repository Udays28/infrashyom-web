"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { Check, FileSpreadsheet, NotebookPen, PhoneMissed, TriangleAlert } from "lucide-react";
import { LogoMark } from "@/components/layout/LogoMark";
import { cn } from "@/lib/cn";

type Tile = "orders" | "payments" | "stock" | "deliveries" | "followups";
type Mode = "mess" | "system";

/**
 * Hero stage. "Before": the notes, chats and spreadsheets a business really runs on, scattered on a desk.
 * "After": each one flies into its place on a clean dashboard. Plays once on view; visitors can flip it back.
 * Only transform/opacity animate, so it stays smooth on phones.
 */
const mess: { id: string; tile: Tile; x: number; y: number; r: number; node: ReactNode }[] = [
  {
    id: "calls",
    tile: "orders",
    x: 0.2,
    y: 0.24,
    r: -6,
    node: (
      <div className="flex items-center gap-2.5 rounded-xl bg-marigold px-3.5 py-3 text-ink shadow-lg">
        <PhoneMissed className="size-4" aria-hidden />
        <span className="text-[13px] font-semibold">3 missed calls</span>
      </div>
    ),
  },
  {
    id: "wa-pay",
    tile: "payments",
    x: 0.74,
    y: 0.3,
    r: 4,
    node: (
      <div className="max-w-[190px] rounded-2xl rounded-tl-sm bg-[#DCF8C6] px-3.5 py-2.5 text-[#0b3d1c] shadow-lg">
        <p className="text-[13px] font-medium">Bhai payment aaya?</p>
        <p className="mt-0.5 text-right text-[10px] opacity-60">10:42 ✓✓</p>
      </div>
    ),
  },
  {
    id: "excel-hang",
    tile: "stock",
    x: 0.5,
    y: 0.12,
    r: 3,
    node: (
      <div className="overflow-hidden rounded-lg border border-ink/15 bg-white text-ink shadow-lg">
        <div className="bg-[#1D6F42] px-3 py-1 text-[10px] text-white">Excel (Not Responding)</div>
        <div className="flex items-center gap-1.5 px-3 py-2 text-[12px]">
          <TriangleAlert className="size-3.5 text-marigold" aria-hidden /> Please wait…
        </div>
      </div>
    ),
  },
  {
    id: "xlsx",
    tile: "stock",
    x: 0.44,
    y: 0.52,
    r: -3,
    node: (
      <div className="flex items-center gap-2 rounded-lg border border-ink/15 bg-white px-3 py-2.5 font-mono text-[12px] text-ink shadow-lg">
        <FileSpreadsheet className="size-4 text-[#1D6F42]" aria-hidden /> Stock_FINAL_v7.xlsx
      </div>
    ),
  },
  {
    id: "wa-delivery",
    tile: "deliveries",
    x: 0.8,
    y: 0.6,
    r: -4,
    node: (
      <div className="max-w-[200px] rounded-2xl rounded-tr-sm bg-white px-3.5 py-2.5 text-ink shadow-lg ring-1 ring-ink/10">
        <p className="text-[13px] font-medium">Delivery kab tak aayegi?</p>
        <p className="mt-0.5 text-right text-[10px] text-ink/50">11:15</p>
      </div>
    ),
  },
  {
    id: "sticky",
    tile: "followups",
    x: 0.2,
    y: 0.68,
    r: 5,
    node: (
      <div className="w-[150px] bg-[#FFE58A] px-3.5 pb-4 pt-3 text-[#412402] shadow-lg">
        <p className="text-[13px] font-semibold leading-snug">Call Ramesh re: order #212 !!</p>
      </div>
    ),
  },
  {
    id: "udhaar",
    tile: "payments",
    x: 0.56,
    y: 0.84,
    r: -7,
    node: (
      <div className="flex items-center gap-2 rounded-md bg-[#F3E9D2] px-3 py-2.5 text-[12px] text-[#5b4214] shadow-lg ring-1 ring-[#5b4214]/15">
        <NotebookPen className="size-4" aria-hidden /> Udhaar diary — page 42
      </div>
    ),
  },
];

export function ChaosToSystem() {
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<Record<string, HTMLDivElement | null>>({});
  const tiles = useRef<Partial<Record<Tile, HTMLDivElement | null>>>({});
  const reduce = useReducedMotion();
  const [auto, setAuto] = useState<Mode>("mess");
  const [picked, setPicked] = useState<Mode | null>(null);
  const mode: Mode = picked ?? (reduce ? "system" : auto);
  const [pos, setPos] = useState<Record<string, { mess: string; system: string }> | null>(null);

  const measure = useCallback(() => {
    const s = stage.current;
    if (!s) return;
    const W = s.clientWidth;
    const H = s.clientHeight;
    const next: Record<string, { mess: string; system: string }> = {};
    for (const m of mess) {
      const el = items.current[m.id];
      const tile = tiles.current[m.tile];
      if (!el || !tile) continue;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const mx = Math.min(Math.max(m.x * W - w / 2, 8), W - w - 8);
      const my = Math.min(Math.max(m.y * H - h / 2, 8), H - h - 8);
      const tx = tile.offsetLeft + tile.offsetWidth / 2 - w / 2;
      const ty = tile.offsetTop + tile.offsetHeight / 2 - h / 2;
      next[m.id] = {
        mess: `translate(${mx}px, ${my}px) rotate(${m.r}deg)`,
        system: `translate(${tx}px, ${ty}px) rotate(0deg) scale(0.4)`,
      };
    }
    setPos(next);
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [measure]);

  // Play once when the stage is on screen (reduced motion shows the result straight away).
  useEffect(() => {
    const s = stage.current;
    if (!s) return;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          timer = setTimeout(() => setAuto("system"), 1600);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(s);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const sys = mode === "system";

  return (
    <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
      <div className="mb-5 flex justify-center">
        <div role="group" aria-label="Show your business before or after" className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-[13px]">
          {(["mess", "system"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setPicked(m)}
              className={cn(
                "rounded-full px-4 py-1.5 font-medium transition-colors duration-300",
                mode === m ? "bg-lime text-ink" : "text-white/60 hover:text-white",
              )}
            >
              {m === "mess" ? "Before Infrashyom" : "After"}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={stage}
        role="img"
        aria-label="Illustration: missed calls, WhatsApp messages, spreadsheets and sticky notes turn into one clean dashboard for orders, payments, stock, deliveries and follow-ups."
        className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-paper ring-1 ring-white/10 sm:aspect-[16/10]"
      >
        {/* the desk */}
        <div aria-hidden className="grid-lines-light absolute inset-0 opacity-70" />
        <p
          aria-hidden
          className={cn(
            "absolute left-5 top-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/40 transition-opacity duration-300",
            sys && "opacity-0",
          )}
        >
          Your business, today
        </p>

        {/* the system */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 flex flex-col bg-ink-800 p-3 text-white transition-opacity duration-700 ease-out-expo sm:p-5",
            sys ? "opacity-100 delay-200" : "opacity-0",
          )}
        >
          <div className="flex items-center justify-between gap-3 px-1 pb-3 sm:pb-4">
            <span className="flex items-center gap-2 text-[13px] font-medium">
              <LogoMark className="w-7" /> Your business, organised
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-lime">
              <span className="size-1.5 rounded-full bg-lime" /> Live
            </span>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 sm:grid-rows-2 sm:gap-3">
            <TileBox ref={(el) => void (tiles.current.orders = el)} show={sys} i={0} accent className="col-span-2 sm:col-span-1 sm:row-span-2">
              <Label className="text-indigo-100">Orders today</Label>
              <div className="mt-auto flex items-end justify-between gap-4">
                <p className="text-[clamp(2.6rem,24cqw,6rem)] font-semibold leading-none tracking-[-0.05em]">212</p>
                <div className="flex h-12 items-end gap-1 sm:h-20" aria-hidden>
                  {[38, 52, 44, 63, 58, 74, 100].map((h, k) => (
                    <span key={k} className={cn("w-2 rounded-sm sm:w-2.5", k === 6 ? "bg-lime" : "bg-white/30")} style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-[12px] text-indigo-100">All confirmed · none missed</p>
            </TileBox>
            <TileBox ref={(el) => void (tiles.current.payments = el)} show={sys} i={1}>
              <Label>Payments</Label>
              <ul className="mt-3 hidden space-y-1.5 text-[12px] text-white/60 sm:block">
                {["Invoice #86", "Invoice #87", "Invoice #88"].map((x) => (
                  <li key={x} className="flex items-center justify-between border-b border-white/[0.06] pb-1.5">
                    {x} <span className="rounded-full bg-lime/15 px-2 text-[10px] font-medium text-lime">Paid</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex items-center gap-1.5 pt-2 text-[15px] font-semibold sm:text-xl">
                <Check className="size-4 text-lime" aria-hidden /> All received
              </p>
            </TileBox>
            <TileBox ref={(el) => void (tiles.current.stock = el)} show={sys} i={2}>
              <Label>Stock</Label>
              <ul className="mt-3 hidden space-y-1.5 text-[12px] text-white/60 sm:block">
                {[["Cartons", "1,240"], ["Labels", "860"], ["Tape", "92"]].map(([k, v]) => (
                  <li key={k} className="flex items-center justify-between border-b border-white/[0.06] pb-1.5">
                    {k} <span className="font-mono text-white/85">{v}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-2 text-[15px] font-semibold sm:text-xl">One source of truth</p>
              <p className="text-[11px] text-white/45">Updated 2 min ago</p>
            </TileBox>
            <TileBox ref={(el) => void (tiles.current.deliveries = el)} show={sys} i={3}>
              <Label>Deliveries</Label>
              <div className="mt-auto h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-lime" />
              </div>
              <p className="mt-2 text-[11px] text-white/45">14 of 18 delivered · tracked</p>
            </TileBox>
            <TileBox ref={(el) => void (tiles.current.followups = el)} show={sys} i={4}>
              <Label>Follow-ups</Label>
              <ul className="mt-auto space-y-1 text-[12px] text-white/80">
                <li className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-lime" aria-hidden /> Ramesh — called
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="size-3.5 text-lime" aria-hidden /> Order #212 — packed
                </li>
              </ul>
            </TileBox>
          </div>
        </div>

        {/* the mess */}
        {mess.map((m, i) => (
          <div
            key={m.id}
            ref={(el) => void (items.current[m.id] = el)}
            aria-hidden
            className="absolute left-0 top-0 will-change-transform"
            style={{
              transform: pos ? pos[m.id]?.[mode] : undefined,
              opacity: pos ? (sys ? 0 : 1) : 0,
              transition: pos
                ? `transform 0.9s cubic-bezier(0.65,0,0.35,1) ${i * 0.06}s, opacity ${sys ? "0.35s" : "0.3s"} ease ${sys ? 0.55 + i * 0.06 : i * 0.04}s`
                : "none",
            }}
          >
            {m.node}
          </div>
        ))}
      </div>
    </div>
  );
}

function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("font-mono text-[10px] uppercase tracking-[0.14em] text-white/45", className)}>{children}</p>;
}

function TileBox({
  ref,
  show,
  i,
  accent,
  className,
  children,
}: {
  ref: (el: HTMLDivElement | null) => void;
  show: boolean;
  i: number;
  accent?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      ref={ref}
      className={cn("flex min-h-0 flex-col rounded-2xl p-3.5", accent ? "bg-indigo" : "bg-white/[0.06]", "transition-[opacity,transform] duration-500 ease-out-expo [container-type:inline-size] sm:p-5", className)}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "none" : "translateY(10px)",
        transitionDelay: show ? `${0.6 + i * 0.08}s` : "0s",
      }}
    >
      {children}
    </div>
  );
}
