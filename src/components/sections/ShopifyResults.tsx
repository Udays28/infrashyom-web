import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { shopifyHighlight } from "@/content/company";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/motion/Counter";

/** Lime highlight band: Shopify stores that convert, backed by one store's results. */
export function ShopifyResults() {
  const { results, pillars, client } = shopifyHighlight;
  return (
    <section className="relative overflow-hidden bg-lime py-24 text-ink sm:py-32">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-[0.12]" />
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-20">
          <Reveal>
            <p className="eyebrow text-ink/70">
              <span className="size-1.5 rounded-full bg-ink" /> Shopify stores · Results
            </p>
            <h2 className="mt-5 text-h2 font-semibold text-balance">
              We build Shopify stores that <span className="underline decoration-[5px] underline-offset-[10px]">actually sell.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-ink/70">
              A good-looking store isn&apos;t the goal — orders are. We design and build Shopify stores around conversion, then set up the
              operations behind them so growth doesn&apos;t break anything.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/contact?service=ecommerce-development" variant="dark">
                Build my Shopify store
              </Button>
              <Link
                href="/services/ecommerce-development"
                className="inline-flex items-center gap-1.5 px-2 text-[15px] font-medium text-ink/70 underline-offset-4 hover:text-ink hover:underline"
              >
                How we do it <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>

          {/* result card */}
          <Reveal delay={0.1}>
            <figure className="rounded-[1.75rem] bg-ink p-7 text-white shadow-[0_40px_90px_-30px_rgba(10,10,10,0.6)] sm:p-10">
              <figcaption className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                <span>{client ? `${client} · Shopify` : "One store we built · Shopify"}</span>
                <span className="flex items-center gap-1.5 text-lime">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-70" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-lime" />
                  </span>
                  Live
                </span>
              </figcaption>
              <dl className="mt-8 divide-y divide-white/10">
                {results.map((r) => (
                  <div key={r.label} className="flex items-end justify-between gap-6 py-5 first:pt-0 last:pb-0">
                    <dt className="pb-2 text-[14px] text-white/55">{r.label}</dt>
                    <dd className="text-right text-[clamp(2.6rem,5.5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em]">
                      <Counter to={r.value} prefix={r.prefix} suffix={r.suffix} />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 border-t border-white/10 pt-5 text-[13px] leading-relaxed text-white/45">
                10,000+ orders and ₹2 crore+ in revenue in less than a year from launch.
              </p>
            </figure>
          </Reveal>
        </div>

        {/* conversion pillars */}
        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.05} className="bg-lime p-6 sm:p-7">
              <span className="font-mono text-[11px] text-ink/50">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
