"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  Globe,
  ShoppingCart,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { services, type Service } from "@/content/services";
import { getProject } from "@/content/projects";
import { getProduct } from "@/content/products";
import { cn } from "@/lib/cn";

const icons: Record<Service["icon"], LucideIcon> = {
  code: Code2,
  globe: Globe,
  cart: ShoppingCart,
  workflow: Workflow,
  compass: Compass,
  smartphone: Smartphone,
};

/** The visitor's problem, in their words — keyed by service slug. */
const headaches: Record<string, string> = {
  "custom-software-development": "Sab kuch Excel aur WhatsApp pe chal raha hai",
  "web-development": "Website purani aur slow lagti hai",
  "ecommerce-development": "Online bechna hai, par shuru kahan se karein?",
  "digital-transformation": "Team ka aadha din manual kaam mein jaata hai",
  "app-development": "Customers ko ek app chahiye",
  "technology-consulting": "Kya banana hai, yahi clear nahi hai",
};

function proofName(p: Service["proof"][number]) {
  const item = p.kind === "work" ? getProject(p.slug) : getProduct(p.slug);
  if (!item) return null;
  return {
    name: item.name.split(" · ")[0],
    href: `/${p.kind === "work" ? "work" : "products"}/${p.slug}`,
  };
}

/** "Pick your headache": problems on the left, the matching fix on a lime panel. */
export function ServicePicker() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const s = services[active];
  const Icon = icons[s.icon];
  const proof = s.proof.map(proofName).filter((p) => p !== null);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + services.length) % services.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
      {/* problems */}
      <div className="min-w-0">
        <div
          role="tablist"
          aria-label="Pick a problem"
          aria-orientation="vertical"
          onKeyDown={onKey}
          className="-mx-5 flex snap-x scroll-px-5 gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible lg:pb-0"
        >
          {services.map((svc, i) => {
            const on = i === active;
            return (
              <button
                key={svc.slug}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${id}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "group flex shrink-0 snap-start items-center gap-3 rounded-2xl border-[1.5px] px-4 py-3.5 text-left text-[15px] font-semibold transition-all duration-300 max-lg:max-w-[260px] sm:text-[16px] lg:px-5 lg:py-4",
                  on
                    ? "border-ink bg-ink text-white shadow-[4px_4px_0_0_#ff8a3d] lg:translate-x-2"
                    : "border-ink/10 bg-white text-ink hover:border-ink",
                )}
              >
                <span
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] text-[12px] font-bold transition-colors",
                    on
                      ? "border-lime bg-lime text-ink"
                      : "border-ink/15 text-ink/50 group-hover:border-ink group-hover:text-ink",
                  )}
                >
                  {i + 1}
                </span>
                <span className="leading-snug">
                  &ldquo;{headaches[svc.slug] ?? svc.title}&rdquo;
                </span>
                <ArrowRight
                  aria-hidden
                  className={cn(
                    "ml-auto hidden size-4 shrink-0 transition-all lg:block",
                    on
                      ? "text-lime"
                      : "-translate-x-1 text-ink/20 group-hover:translate-x-0 group-hover:text-ink",
                  )}
                />
              </button>
            );
          })}
        </div>
        <p className="mt-6 hidden items-center gap-3 pl-2 text-[15px] text-ink/60 lg:flex">
          <svg
            aria-hidden
            viewBox="0 0 60 40"
            className="w-12 -rotate-6 text-ink/50"
          >
            <path
              d="M6 6 C 8 26, 26 34, 52 30"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M43 22 L53 30 L42 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>
            Kuch aur hai?{" "}
            <Link
              href="/contact"
              className="font-semibold text-ink underline decoration-tangerine decoration-[3px] underline-offset-4"
            >
              Bata do
            </Link>{" "}
            and we&apos;ll figure it out together.
          </span>
        </p>
      </div>

      {/* the fix */}
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className="relative overflow-hidden rounded-[2rem] border-[1.5px] border-ink bg-lime p-6 shadow-[8px_8px_0_0_#ff8a3d] sm:p-9 lg:flex lg:min-h-[540px] lg:flex-col"
      >
        <div
          aria-hidden
          className="dots absolute -right-2 top-4 size-28 text-ink/20"
        />
        <div
          aria-hidden
          className="absolute -bottom-20 -right-16 size-52 rounded-full border-[1.5px] border-ink bg-tangerine max-sm:hidden"
        />
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="absolute bottom-24 right-8 size-7 rotate-12 text-ink max-sm:hidden"
        >
          <path
            d="M12 1.5 L14 10 L22.5 12 L14 14 L12 22.5 L10 14 L1.5 12 L10 10 Z"
            fill="currentColor"
          />
        </svg>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.slug}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-1 flex-col"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex -rotate-3 rounded-full border-[1.5px] border-ink bg-tangerine px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-ink">
                The fix
              </span>
              <span className="grid size-16 shrink-0 rotate-6 place-items-center rounded-2xl border-[1.5px] border-ink bg-tangerine shadow-[3px_3px_0_0_#0a0a0a] sm:size-20">
                <Icon
                  className="size-7 sm:size-9"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </span>
            </div>

            <h3 className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)] font-extrabold leading-[1] tracking-[-0.04em]">
              {s.title}
            </h3>
            <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-ink/75">
              {s.short}
            </p>

            <p className="mt-7 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/55">
              What you get
            </p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {s.deliverables.slice(0, 4).map((d) => (
                <li
                  key={d.title}
                  className="flex items-start gap-2.5 text-[15px] font-semibold leading-snug"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-lime">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {d.title}
                </li>
              ))}
            </ul>

            {proof.length > 0 && (
              <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="text-[13px] font-semibold text-ink/60">
                  Done it for
                </span>
                {proof.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="rounded-full border-[1.5px] border-ink/25 bg-white/60 px-3 py-1 text-[13px] font-semibold transition-colors hover:border-ink hover:bg-tangerine"
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-8">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-lime transition-transform hover:-translate-y-0.5"
              >
                Let&apos;s fix this
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <Link
                href={`/services/${s.slug}`}
                className="text-[15px] font-semibold underline decoration-2 underline-offset-4"
              >
                How we do it
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
