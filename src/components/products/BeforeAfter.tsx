"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { MoveHorizontal } from "lucide-react";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import type { Product } from "@/content/products";
import { cn } from "@/lib/cn";

type Kind = Product["mockup"];

/** The mess each product replaces: a spreadsheet, sticky notes and an anxious WhatsApp. */
const chaos: Record<Kind, { file: string; cols: string[]; rows: string[][]; notes: string[]; wa: string }> = {
  orders: {
    file: "orders_FINAL_v3.xlsx",
    cols: ["Order", "Customer", "Status", "Updated by"],
    rows: [
      ["#212", "Sharma Traders", "Dispatched?", "Ravi"],
      ["#213", "Gupta & Sons", "Pending", "??"],
      ["#214", "Mehta Retail", "#REF!", "Priya"],
      ["#215", "Jain Stores", "Pending", ""],
      ["#216", "Verma Bros", "Cancelled?", "Ravi"],
    ],
    notes: ["Order 214 dispatched??", "Who changed row 9?"],
    wa: "Bhai, order ka status kya hai?",
  },
  delivery: {
    file: "delivery_list (2).xlsx",
    cols: ["AWB", "City", "Courier", "Status"],
    rows: [
      ["…881", "Pune", "??", "Out for delivery?"],
      ["…882", "Jaipur", "Delhivery", "Pending"],
      ["…883", "Surat", "", "#N/A"],
      ["…884", "Nagpur", "Bluedart", "Returned??"],
      ["…885", "Lucknow", "??", "Pending"],
    ],
    notes: ["Courier number kahan hai?", "Sales never told us"],
    wa: "Customer is calling again…",
  },
  vendors: {
    file: "vendor_payments_FINAL.xlsx",
    cols: ["Vendor", "Invoice", "Amount", "Paid?"],
    rows: [
      ["Fabric Co.", "INV-091", "₹48,200", "Yes?"],
      ["Buttons Ltd", "missing", "₹6,750", "No"],
      ["Dye House", "INV-094", "#VALUE!", "??"],
      ["Thread Hub", "INV-097", "₹12,400", ""],
      ["Pack Pro", "INV-099", "₹9,100", "Ask Amit"],
    ],
    notes: ["Paid or not??", "Invoice missing again"],
    wa: "Payment kab tak aayega?",
  },
  sports: {
    file: "tournament_fixtures.xlsx",
    cols: ["Match", "Team A", "Team B", "Score"],
    rows: [
      ["M1", "Tigers", "Falcons", "2 : 1"],
      ["M2", "Kings", "Rovers", "??"],
      ["M3", "Titans", "Warriors", "#REF!"],
      ["M4", "Tigers", "Kings", "TBD"],
      ["M5", "Falcons", "Titans", ""],
    ],
    notes: ["Team B match kab hai?", "Update scores pls"],
    wa: "Fixtures bhej do please",
  },
};

const messy = (v: string) => v.includes("?") || v.startsWith("#") || v === "" || v === "missing";

function ChaosSheet({ kind }: { kind: Kind }) {
  const c = chaos[kind];
  return (
    <div className="relative size-full overflow-hidden bg-white text-ink">
      {/* toolbar */}
      <div className="flex items-center gap-2 border-b border-ink/10 bg-[#f3f3ef] py-3 pl-[104px] pr-4">
        <span className="rounded bg-[#1f7a4a] px-1.5 py-0.5 text-[10px] font-bold text-white">X</span>
        <span className="truncate font-mono text-[11px] text-ink/60">{c.file}</span>
        <span className="ml-auto hidden font-mono text-[10px] text-red-600 sm:inline">3 people editing</span>
      </div>
      {/* grid */}
      <table className="w-full table-fixed border-collapse font-mono text-[11px] sm:text-[12px]">
        <thead>
          <tr>
            {c.cols.map((h) => (
              <th key={h} className="border border-ink/10 bg-[#f7f7f3] px-2 py-1.5 text-left font-semibold text-ink/60">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.rows.map((r, i) => (
            <tr key={i}>
              {r.map((v, j) => (
                <td
                  key={j}
                  className={cn(
                    "truncate border border-ink/10 px-2 py-2",
                    messy(v) && "bg-[#ffe1dc] font-semibold text-red-700",
                    i === 2 && j === 1 && "bg-[#fff3a8]",
                  )}
                >
                  {v || " "}
                </td>
              ))}
            </tr>
          ))}
          {Array.from({ length: 4 }).map((_, i) => (
            <tr key={`e${i}`}>
              {c.cols.map((h) => (
                <td key={h} className="border border-ink/10 px-2 py-2">
                  &nbsp;
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* sticky notes */}
      <span className="absolute bottom-[18%] left-[6%] w-[42%] max-w-[180px] -rotate-6 bg-[#fff3a8] p-3 text-[12px] font-semibold leading-snug shadow-[2px_3px_0_0_rgba(10,10,10,0.15)] sm:text-[13px]">
        {c.notes[0]}
      </span>
      <span className="absolute bottom-[8%] left-[38%] hidden w-[34%] max-w-[160px] rotate-3 bg-[#ffd6a8] p-3 text-[12px] font-semibold leading-snug shadow-[2px_3px_0_0_rgba(10,10,10,0.15)] sm:block sm:text-[13px]">
        {c.notes[1]}
      </span>
      {/* the WhatsApp that never stops */}
      <span className="absolute bottom-[26%] right-[4%] max-w-[46%] rounded-2xl rounded-br-sm bg-[#dcf8c6] px-3 py-2 text-[12px] leading-snug shadow-[0_6px_16px_-6px_rgba(0,0,0,0.25)] sm:text-[13px]">
        {c.wa}
        <span className="mt-0.5 block text-right text-[10px] text-ink/40">11:47 pm</span>
      </span>
      {/* a red circle someone drew */}
      <svg aria-hidden viewBox="0 0 100 40" className="absolute left-[44%] top-[33%] w-[30%] text-red-500/80">
        <ellipse cx="50" cy="20" rx="46" ry="15" fill="none" stroke="currentColor" strokeWidth="2.5" transform="rotate(-4 50 20)" />
      </svg>
    </div>
  );
}

/** Drag to wipe a product's "before" (spreadsheet chaos) into its "after" (the product). */
export function BeforeAfter({ product }: { product: Product }) {
  const [pos, setPos] = useState(72);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "-25% 0px" });
  const reduce = useReducedMotion();

  // a little demo wipe the first time it scrolls in
  useEffect(() => {
    if (!inView || reduce) return;
    const ctrl = animate(72, 28, {
      duration: 1.1,
      delay: 0.3,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => !touched.current && setPos(v),
    });
    return () => ctrl.stop();
  }, [inView, reduce]);

  return (
    <div
      ref={box}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-[1.75rem] border-[1.5px] border-ink bg-ink shadow-[7px_7px_0_0_#0a0a0a]"
    >
      {/* after */}
      <div className="absolute inset-0 grid place-items-center p-4 sm:p-7">
        <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
        <ProductMockup kind={product.mockup} compact className="relative w-full" />
      </div>

      {/* before */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden>
        <ChaosSheet kind={product.mockup} />
      </div>

      {/* labels */}
      <span className="pointer-events-none absolute left-3 top-2.5 rounded-full border-[1.5px] border-ink bg-white px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] ">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-2.5 rounded-full bg-lime px-3 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-ink ">
        After<span className="hidden sm:inline"> · {product.name}</span>
      </span>

      {/* handle */}
      <div className="pointer-events-none absolute inset-y-0 z-10 w-[3px] -translate-x-1/2 bg-lime" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-ink bg-lime shadow-[3px_3px_0_0_#0a0a0a]">
          <MoveHorizontal className="size-5" aria-hidden />
        </span>
      </div>

      {/* the actual control: an invisible range covering the panel */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => {
          touched.current = true;
          setPos(Number(e.target.value));
        }}
        aria-label={`Before and after ${product.name}: drag to compare`}
        className="absolute inset-0 z-20 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
