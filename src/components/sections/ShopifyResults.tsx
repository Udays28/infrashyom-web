"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, BadgeCheck, Rocket, ShoppingBag, Smartphone, Sparkles } from "lucide-react";
import { shopifyHighlight } from "@/content/company";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/motion/Counter";
import { cn } from "@/lib/cn";

const stampIcons = [Sparkles, Smartphone, BadgeCheck, Rocket];
const stampTilt = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1", "rotate-2"];

/** Where the "New order!" pings pop up around the pile. */
const pings = [
  { pos: "right-0 top-2 sm:-right-2", delay: "0s" },
  { pos: "left-0 top-[22%] sm:-left-4", delay: "1.4s" },
  { pos: "right-2 top-[44%] max-sm:hidden sm:-right-6", delay: "2.8s" },
];

/** A cardboard parcel with a shipping label. */
function Parcel({
  className,
  tilt,
  delay,
  big,
  caption,
  barcode = true,
  show,
}: {
  show: boolean;
  className?: string;
  tilt: number;
  delay: number;
  big: React.ReactNode;
  caption: string;
  barcode?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: -320, opacity: 0, rotate: tilt * 4 }}
      animate={show || reduce ? { y: 0, opacity: 1, rotate: tilt } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay }}
      className={cn(
        "relative shrink-0 rounded-[10px] border-[1.5px] border-ink bg-kraft shadow-[5px_5px_0_0_#0a0a0a]",
        className,
      )}
    >
      {/* lid line + packing tape */}
      <span aria-hidden className="absolute inset-x-0 top-[18%] border-t-[1.5px] border-dashed border-ink/25" />
      <span aria-hidden className="absolute inset-y-0 left-[14%] w-[13%] border-x border-ink/10 bg-lime/70" />
      {/* shipping label */}
      <span className="absolute right-[7%] top-1/2 flex -translate-y-1/2 flex-col rounded-md border-[1.5px] border-ink bg-white px-3 py-2 sm:px-4 sm:py-2.5">
        <span className="font-display text-[clamp(1.5rem,3.4vw,2.6rem)] font-extrabold leading-none tracking-[-0.05em]">{big}</span>
        <span className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink/60 sm:text-[12px]">{caption}</span>
        {barcode && (
          <span
            aria-hidden
            className="mt-2 h-3 w-full opacity-70"
            style={{ background: "repeating-linear-gradient(90deg,#0a0a0a 0 2px,transparent 2px 4px,#0a0a0a 4px 5px,transparent 5px 8px)" }}
          />
        )}
      </span>
    </motion.div>
  );
}

/** Tangerine band: a pile of parcels that is the result of one Shopify store we built. */
export function ShopifyResults() {
  const { results, pillars } = shopifyHighlight;
  const [orders, revenue, months] = results;
  const pile = useRef<HTMLDivElement>(null);
  const show = useInView(pile, { once: true, margin: "-120px" });

  return (
    <section className="relative overflow-hidden bg-tangerine py-20 text-ink sm:py-28">
      <div aria-hidden className="dots absolute -left-6 top-10 h-36 w-52 text-ink/20" />
      <div aria-hidden className="dots absolute bottom-16 right-[46%] size-28 text-ink/15" />

      <div className="container-x relative">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* words */}
          <Reveal>
            <p className="inline-flex -rotate-2 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-[13px] font-semibold">
              <ShoppingBag className="size-3.5" aria-hidden /> Shopify · real results
            </p>
            <h2 className="mt-6 text-[clamp(2.6rem,6vw,5.2rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
              Ding! Ding! <span className="hl">Ding!</span>
            </h2>
            <p className="mt-5 max-w-md text-[clamp(1.2rem,2vw,1.5rem)] font-bold leading-snug tracking-[-0.02em]">
              That&apos;s the sound of a Shopify store we built — over 10,000 times, in under a year.
            </p>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-ink/75">
              A pretty store isn&apos;t the goal — orders are. We design around how your customers buy, then set up shipping, payments and
              stock so the growth doesn&apos;t break anything.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact?service=ecommerce-development"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-[16px] font-semibold text-lime transition-transform hover:-translate-y-0.5"
              >
                Build my Shopify store
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <Link href="/services/ecommerce-development" className="text-[15px] font-semibold underline decoration-2 underline-offset-4">
                How we do it
              </Link>
            </div>
          </Reveal>

          {/* the pile */}
          <div ref={pile} className="relative mx-auto w-full max-w-[540px]" role="img" aria-label="10,000+ orders, ₹2 crore+ revenue, in under 12 months">
            {pings.map((p) => (
              <span
                key={p.delay}
                aria-hidden
                style={{ animationDelay: p.delay }}
                className={cn(
                  "ding absolute z-10 flex items-center gap-2 rounded-2xl border-[1.5px] border-ink bg-white px-3 py-2 shadow-[3px_3px_0_0_#0a0a0a]",
                  p.pos,
                )}
              >
                <span className="grid size-7 place-items-center rounded-lg bg-lime">
                  <ShoppingBag className="size-3.5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[13px] font-bold">New order!</span>
                  <span className="block text-[11px] text-ink/50">just now</span>
                </span>
              </span>
            ))}

            <div aria-hidden className="flex flex-col items-center pt-16">
              <Parcel
                show={show}
                className="h-[104px] w-[52%] sm:h-[124px]"
                tilt={4}
                delay={0.5}
                big={`${months.prefix}${months.value}`}
                caption="months"
                barcode={false}
              />
              <Parcel
                show={show}
                className="-mt-1 h-[124px] w-[72%] sm:h-[148px]"
                tilt={-2}
                delay={0.28}
                big={`${revenue.prefix}${revenue.value}${revenue.suffix}`}
                caption="revenue"
              />
              <Parcel
                show={show}
                className="-mt-1 h-[150px] w-[94%] sm:h-[178px]"
                tilt={0.5}
                delay={0.06}
                big={<Counter to={orders.value} suffix={orders.suffix} />}
                caption="orders shipped"
              />
            </div>

            {/* floor + the very first parcel */}
            <div aria-hidden className="relative mt-1 border-t-[2px] border-ink">
              <span className="absolute -top-[54px] -left-2 flex h-[50px] w-[70px] -rotate-6 items-center justify-center rounded-md border-[1.5px] border-ink bg-kraft text-[11px] font-bold sm:-left-6">
                <span className="rounded-sm border border-ink bg-white px-1.5 py-0.5">#1</span>
              </span>
              <span className="absolute -left-2 top-3 -rotate-3 text-[13px] font-semibold italic text-ink/70 sm:-left-6">
                ↑ where it started
              </span>
            </div>
          </div>
        </div>

        {/* rubber stamps */}
        <ul className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => {
            const Icon = stampIcons[i % stampIcons.length];
            return (
              <Reveal as="li" key={p.title} delay={i * 0.06} className={stampTilt[i % stampTilt.length]}>
                <div className="h-full rounded-2xl border-[1.5px] border-ink bg-white p-1.5">
                  <div className="h-full rounded-xl border-[1.5px] border-dashed border-ink/40 p-5">
                    <span className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-ink/55">
                      <Icon className="size-4 text-ink" aria-hidden /> Stamp {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-[20px] font-extrabold tracking-[-0.03em]">{p.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink/65">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
