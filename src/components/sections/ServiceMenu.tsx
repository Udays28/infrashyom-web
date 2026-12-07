"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Globe,
  Plus,
  ShoppingCart,
  Smartphone,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { services, type Service } from "@/content/services";
import { site } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

const icons: Record<Service["icon"], LucideIcon> = {
  code: Code2,
  globe: Globe,
  cart: ShoppingCart,
  workflow: Workflow,
  compass: Compass,
  smartphone: Smartphone,
};

function orderHref(picked: Service[]) {
  const text = picked.length
    ? `Hi Uday, here's my order from your services menu:\n${picked.map((s) => `• ${s.title}`).join("\n")}\nCan we talk about it?`
    : "Hi Uday, I'm not sure which service I need. Can you help me pick?";
  return `${site.whatsappHref}?text=${encodeURIComponent(text)}`;
}

/** Zig-zag "torn paper" bottom edge for the ticket. */
function TornEdge() {
  const teeth = 20;
  const w = 100 / teeth;
  const pts = Array.from(
    { length: teeth },
    (_, i) => `${i * w},0 ${i * w + w / 2},8 ${(i + 1) * w},0`,
  ).join(" ");
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 9"
      preserveAspectRatio="none"
      className="block h-3 w-full"
    >
      <polygon points={`0,0 ${pts} 100,0`} fill="#fff" />
      <polyline
        points={pts}
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Services as a menu: add what you need, and send the ticket to Uday on WhatsApp. */
export function ServiceMenu() {
  const [picked, setPicked] = useState<string[]>([]);
  const reduce = useReducedMotion();
  const toggle = (slug: string) =>
    setPicked((p) =>
      p.includes(slug) ? p.filter((x) => x !== slug) : [...p, slug],
    );
  const chosen = picked
    .map((slug) => services.find((s) => s.slug === slug)!)
    .filter(Boolean);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
      {/* the menu */}
      <div className="rounded-[2rem] border-[1.5px] border-ink bg-white p-5 shadow-[7px_7px_0_0_#0a0a0a] sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-dashed border-ink/25 pb-6">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-ink/45">
              Infrashyom · Bhopal
            </p>
            <h2 className="mt-1 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-none tracking-[-0.045em]">
              The <span className="hl">menu.</span>
            </h2>
          </div>
          <p className="max-w-[16rem] text-[14px] leading-snug text-ink/55">
            Add what you need. Most good projects are a combo.
          </p>
        </div>

        <ol className="divide-y-[1.5px] divide-dashed divide-ink/15">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            const on = picked.includes(s.slug);
            return (
              <li key={s.slug} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-4 py-6 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-6">
                <span
                  className={cn(
                    "grid size-12 shrink-0 place-items-center rounded-2xl border-[1.5px] border-ink transition-colors duration-300 sm:size-14",
                    on ? "bg-lime" : "bg-paper",
                  )}
                >
                  <Icon
                    className="size-5 sm:size-6"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-3">
                    <Link
                      href={`/services/${s.slug}`}
                      className="group font-display inline-flex items-center gap-1.5 text-[clamp(1.2rem,2vw,1.5rem)] font-extrabold leading-tight tracking-[-0.03em] hover:underline hover:decoration-lime hover:decoration-[3px] hover:underline-offset-4"
                    >
                      <span className="text-ink/25">
                        {String(i + 1).padStart(2, "0")}
                      </span>{" "}
                      {s.title}
                      <ArrowUpRight
                        className="size-4 shrink-0 text-ink/30 transition-colors group-hover:text-ink"
                        aria-hidden
                      />
                    </Link>
                    <span
                      aria-hidden
                      className="mb-1.5 hidden flex-1 border-b-2 border-dotted border-ink/20 md:block"
                    />
                  </div>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink/65">
                    {s.short}
                  </p>
                  <p className="mt-2 text-[13px] text-ink/45">
                    <span className="font-semibold text-ink/60">Includes:</span>{" "}
                    {s.deliverables.map((d) => d.title).join(" · ")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(s.slug)}
                  aria-pressed={on}
                  aria-label={`${on ? "Remove" : "Add"} ${s.title}`}
                  className={cn(
                    "col-start-2 inline-flex h-11 shrink-0 items-center gap-1.5 justify-self-start self-start rounded-full sm:col-start-auto border-[1.5px] border-ink px-4 text-[14px] font-bold transition-all duration-300",
                    on
                      ? "bg-ink text-lime"
                      : "bg-white hover:-translate-y-0.5 hover:bg-lime",
                  )}
                >
                  {on ? (
                    <Check className="size-4" aria-hidden />
                  ) : (
                    <Plus className="size-4" aria-hidden />
                  )}
                  <span>{on ? "Added" : "Add"}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* the ticket (desktop) */}
      <aside className="sticky top-28 hidden lg:block" aria-label="Your order">
        <div className="-rotate-1">
          <div className="rounded-t-2xl border-x-[1.5px] border-t-[1.5px] border-ink bg-white px-7 pb-8 pt-7">
            <div className="flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.16em] text-ink/45">
              <span>Your order</span>
              <span>
                {chosen.length} item{chosen.length === 1 ? "" : "s"}
              </span>
            </div>
            <div className="mt-4 border-t-[1.5px] border-dashed border-ink/25" />
            <ul className="min-h-[120px] py-4">
              <AnimatePresence initial={false}>
                {chosen.map((s) => (
                  <motion.li
                    key={s.slug}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: 12 }}
                    className="flex items-center justify-between gap-3 py-1.5 font-mono text-[14px]"
                  >
                    <span className="truncate">1 × {s.title}</span>
                    <button
                      type="button"
                      onClick={() => toggle(s.slug)}
                      aria-label={`Remove ${s.title}`}
                      className="grid size-6 shrink-0 place-items-center rounded-full text-ink/40 hover:bg-paper hover:text-ink"
                    >
                      <X className="size-3.5" aria-hidden />
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
              {chosen.length === 0 && (
                <li className="py-6 text-center text-[14px] leading-relaxed text-ink/45">
                  Nothing yet.
                  <br />
                  Tap <span className="font-bold text-ink">Add</span> on
                  anything that fits.
                </li>
              )}
            </ul>
            <div className="border-t-[1.5px] border-dashed border-ink/25 pt-4 font-mono text-[13px] text-ink/55">
              <div className="flex justify-between">
                <span>Estimate</span>
                <span>after a quick chat</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span>Hidden costs</span>
                <span>0</span>
              </div>
            </div>
            <a
              href={orderHref(chosen)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[15px] font-semibold text-lime transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-4" />{" "}
              {chosen.length ? "Send my order to Uday" : "Help me pick"}
            </a>
            <p className="mt-3 text-center text-[12px] text-ink/45">
              Opens WhatsApp with your list ready.
            </p>
          </div>
          <TornEdge />
        </div>
      </aside>

      {/* the ticket (phones): a bar that appears once something is added */}
      <AnimatePresence>
        {chosen.length > 0 && (
          <motion.div
            initial={reduce ? false : { y: 90 }}
            animate={{ y: 0 }}
            exit={reduce ? undefined : { y: 90 }}
            className="fixed bottom-5 left-3 right-[84px] z-[70] flex items-center justify-between gap-3 rounded-2xl border-[1.5px] border-ink bg-white p-2.5 pl-4 shadow-[4px_4px_0_0_#0a0a0a] lg:hidden"
          >
            <span className="text-[14px] font-bold">
              {chosen.length} added
            </span>
            <a
              href={orderHref(chosen)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[14px] font-semibold text-lime"
            >
              <WhatsAppIcon className="size-4" /> Send to Uday
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
