import Link from "next/link";
import { ArrowUpRight, Heart, IndianRupee, Package, ShoppingBag, Sparkles, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/motion/Counter";
import { cn } from "@/lib/cn";

const tapeTop = ["10,000+ orders", "₹2 Cr+ in sales", "under 12 months", "one Shopify store"];
const tapeBottom = ["Ding! New order", "Ding! New order", "Ding! Another one"];

/** Floating graphics around the number. */
const floaters: { Icon: LucideIcon; pos: string; r: string; delay: string; tone: string }[] = [
  { Icon: ShoppingBag, pos: "left-[1%] top-[-12%]", r: "-12deg", delay: "0s", tone: "bg-white" },
  { Icon: IndianRupee, pos: "right-[3%] bottom-[-4%]", r: "10deg", delay: "0.6s", tone: "bg-ink text-lime" },
  { Icon: Package, pos: "left-[20%] bottom-[-8%]", r: "8deg", delay: "1.2s", tone: "bg-white" },
  { Icon: Heart, pos: "right-[12%] top-[-16%]", r: "-8deg", delay: "1.8s", tone: "bg-white" },
];

function Tape({ items, className, reverse }: { items: string[]; className?: string; reverse?: boolean }) {
  const row = [...items, ...items, ...items];
  return (
    <div aria-hidden className={cn("relative -mx-10 overflow-hidden border-y-[1.5px] border-ink py-3", className)}>
      <div className={cn("flex w-max", reverse ? "animate-marquee-reverse" : "animate-marquee")}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span key={i} className="flex items-center gap-5 px-5 text-[clamp(1rem,1.8vw,1.35rem)] font-extrabold uppercase tracking-[-0.01em]">
                {t} <Sparkles className="size-4 shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Lime poster: one Shopify store's order count, with everything turned up. */
export function ShopifyResults() {
  return (
    <section className="relative overflow-hidden bg-lime text-ink">
      {/* sunburst */}
      <div
        aria-hidden
        className="spin-slow pointer-events-none absolute left-1/2 top-1/2 -ml-[900px] -mt-[900px] size-[1800px] rounded-full"
        style={{ background: "repeating-conic-gradient(rgba(10,10,10,0.07) 0deg 7deg, transparent 7deg 14deg)" }}
      />

      <Tape items={tapeTop} className="mt-10 -rotate-2 bg-ink text-lime" />

      <div className="container-x relative py-14 text-center sm:py-16">
        <Reveal>
          <p className="mx-auto inline-flex -rotate-1 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-4 py-2 text-[clamp(0.95rem,1.6vw,1.15rem)] font-bold shadow-[3px_3px_0_0_#0a0a0a]">
            <ShoppingBag className="size-4" aria-hidden /> We built a Shopify store. In under a year, it did…
          </p>
        </Reveal>

        <div className="relative mx-auto mt-6 max-w-6xl">
          {floaters.map(({ Icon, pos, r, delay, tone }) => (
            <span
              key={pos}
              aria-hidden
              style={{ "--r": r, animationDelay: delay } as React.CSSProperties}
              className={cn(
                "bob absolute z-10 hidden size-14 md:grid place-items-center rounded-full border-[1.5px] border-ink shadow-[3px_3px_0_0_#0a0a0a] sm:size-20",
                pos,
                tone,
              )}
            >
              <Icon className="size-6 sm:size-9" strokeWidth={2} />
            </span>
          ))}

          <p
            className="font-display relative text-[min(24vw,20rem)] font-extrabold leading-[0.85] tracking-[-0.07em] tabular-nums"
            aria-label="10,000+ orders"
          >
            <Counter to={10000} suffix="+" duration={2.2} />
          </p>
          <p className="font-display -mt-1 text-[clamp(1.8rem,5vw,4rem)] font-extrabold leading-none tracking-[-0.05em]">
            orders. <span className="hl">Yes, really.</span>
          </p>

          {/* stickers */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:contents">
            <span className="rotate-3 rounded-full border-[1.5px] border-ink bg-white px-5 py-2.5 text-[clamp(1rem,2vw,1.5rem)] font-extrabold shadow-[4px_4px_0_0_#0a0a0a] md:absolute md:right-[14%] md:top-[66%] md:rotate-[8deg]">
              ₹2 Cr+ in sales
            </span>
            <span className="-rotate-3 rounded-full border-[1.5px] border-ink bg-ink px-5 py-2.5 text-[clamp(1rem,2vw,1.5rem)] font-extrabold text-lime shadow-[4px_4px_0_0_#ffffff] md:absolute md:left-[2%] md:top-[70%] md:-rotate-[8deg]">
              in &lt; 12 months
            </span>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-12 flex flex-col items-center gap-5">
          <p className="text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">Your store could be next.</p>
          <Link
            href="/contact?service=ecommerce-development"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-[17px] font-semibold text-lime shadow-[4px_4px_0_0_#ffffff] transition-transform hover:-translate-y-1"
          >
            Build mine
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </Reveal>
      </div>

      <Tape items={tapeBottom} reverse className="mb-10 rotate-[1.5deg] bg-white" />
    </section>
  );
}
