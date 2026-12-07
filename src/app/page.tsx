import Link from "next/link";
import { ArrowRight, Code2, Compass, Globe, ShoppingCart, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ChaosToSystem } from "@/components/sections/ChaosToSystem";
import { ShopifyResults } from "@/components/sections/ShopifyResults";
import { FounderScene } from "@/components/sections/FounderScene";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProjectCard } from "@/components/work/ProjectCard";
import { services, type Service } from "@/content/services";
import { projects } from "@/content/projects";
import { team } from "@/content/company";

const serviceIcons: Record<Service["icon"], LucideIcon> = {
  code: Code2,
  globe: Globe,
  cart: ShoppingCart,
  workflow: Workflow,
  compass: Compass,
  smartphone: Smartphone,
};

/**
 * Home, in six scenes. Each colour has one job:
 * ink = engineering, paper = calm reading, lime = action, indigo = proof, marigold = people.
 */
export default function Home() {
  return (
    <>
      {/* 1 · The mess → the system */}
      <section className="dark-surface relative overflow-hidden bg-ink text-white">
        <div className="grid-lines mask-fade-b absolute inset-0" aria-hidden />
        <div className="container-x relative pb-20 pt-32 sm:pb-28 sm:pt-40">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-[13px] text-white/70">
                <span className="whitespace-nowrap rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">119+ projects</span>
                Software for growing businesses
              </p>
            </Reveal>
            <SplitReveal
              className="mt-7 text-display font-semibold"
              delay={0.1}
              parts={[
                { text: "Running your business on" },
                "br",
                { text: "WhatsApp and Excel?", className: "text-white/40" },
                "br",
                { text: "Let's fix that.", className: "accent text-lime" },
              ]}
            />
            <Reveal delay={0.45}>
              <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/60">
                We build the software that runs it for you — order systems, vendor platforms, web apps and Shopify stores.
              </p>
            </Reveal>
            <Reveal delay={0.55}>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/contact">Let&apos;s discuss your project</Button>
                <Button href="/work" variant="outline-light">
                  See our work
                </Button>
              </div>
            </Reveal>
          </div>

          <ChaosToSystem />
        </div>
      </section>

      {/* 2 · What we build */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we build"
            title={
              <>
                Six things, <span className="accent">done properly.</span>
              </>
            }
            action={
              <Button href="/services" variant="dark">
                All services
              </Button>
            }
          />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.icon];
              return (
                <Reveal as="li" key={s.slug} delay={(i % 3) * 0.05}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-ink/[0.08] bg-white p-5 transition-colors duration-300 hover:border-ink"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-lime transition-transform duration-300 group-hover:-rotate-6">
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-[17px] font-semibold tracking-tight">{s.title}</span>
                        <ArrowRight className="size-4 shrink-0 text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-ink" aria-hidden />
                      </span>
                      <span className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-ink/55">{s.short}</span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 3 · Work */}
      <section className="dark-surface bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <SectionHeading
            dark
            eyebrow="Selected work · 119+ projects"
            title={
              <>
                Live today, <span className="accent text-lime">working hard.</span>
              </>
            }
            action={
              <Button href="/work" variant="outline-light">
                All work
              </Button>
            }
          />
          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {projects.slice(0, 4).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.06}>
                <ProjectCard project={p} tone="dark" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · Proof */}
      <ShopifyResults />

      {/* 5 · People */}
      <FounderScene person={team[0]} />

      {/* 6 · Action */}
      <CtaBand
        title="Your business, minus the chaos."
        body="Tell us how things run today — WhatsApp, Excel, diaries, wherever. We'll show you what to build first, and what not to."
      />
    </>
  );
}
