import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Handshake, Gauge } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroStage } from "@/components/sections/HeroStage";
import { StackedProducts } from "@/components/sections/StackedProducts";
import { PinnedProcess } from "@/components/sections/PinnedProcess";
import { StatsBand } from "@/components/sections/StatsBand";
import { Faq } from "@/components/sections/Faq";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { JsonLd } from "@/components/JsonLd";
import { IndustryCards } from "@/components/sections/IndustryCards";
import { ServiceArt } from "@/components/graphics/ServiceArt";
import { TechLogos } from "@/components/graphics/TechLogos";
import { WorkIndex } from "@/components/work/WorkIndex";
import { ShopifyResults } from "@/components/sections/ShopifyResults";
import { FounderFeature } from "@/components/sections/FounderFeature";
import { CtaBand } from "@/components/sections/CtaBand";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { projects } from "@/content/projects";
import { faqs, processSteps, team, testimonials } from "@/content/company";

const reasons = [
  {
    icon: Layers,
    title: "We build products, not just projects",
    body: "Our own four products shape every client build.",
  },
  {
    icon: Gauge,
    title: "Business outcomes before features",
    body: "We fix where your operation leaks time and money.",
  },
  {
    icon: ShieldCheck,
    title: "Honest scope, transparent progress",
    body: "Clear estimates, regular demos, no inflated promises.",
  },
  {
    icon: Handshake,
    title: "A partner after launch",
    body: "We support, improve and grow what we ship.",
  },
];

export default function Home() {
  const founder = team[0];
  return (
    <>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="dark-surface relative overflow-hidden bg-ink text-white">
        <div className="grid-lines mask-fade-b absolute inset-0" aria-hidden />
        <div className="absolute -top-64 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-lime/[0.09] blur-[160px]" aria-hidden />
        <div className="container-x relative pb-24 pt-36 sm:pt-44">
          <div className="mx-auto max-w-5xl text-center">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-[13px] text-white/70 backdrop-blur">
                <span className="whitespace-nowrap rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">119+ projects</span>
                Software engineering for growing businesses
              </p>
            </Reveal>
            <SplitReveal
              className="mt-8 text-display font-semibold"
              delay={0.15}
              parts={[
                { text: "Engineering technology." },
                "br",
                { text: "Empowering", className: "text-white/40" },
                { text: "businesses.", className: "accent text-lime" },
              ]}
            />
            <Reveal delay={0.55}>
              <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/60 sm:text-xl">
                We turn the spreadsheets, phone calls and WhatsApp threads that run your business into software that runs itself — order and delivery systems, vendor platforms, web applications and online stores.
              </p>
            </Reveal>
            <Reveal delay={0.7}>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Magnetic>
                  <Button href="/contact">Let&apos;s discuss your project</Button>
                </Magnetic>
                <Magnetic>
                  <Button href="/work" variant="outline-light">
                    Explore our work
                  </Button>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          <HeroStage />

          <div className="mt-28">
            <StatsBand />
          </div>
        </div>

        {/* client marquee */}
        <div className="relative border-t border-white/[0.07] py-6">
          <p className="sr-only">Some of the client platforms we have delivered</p>
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <ul className="animate-marquee flex shrink-0 items-center gap-14 pr-14" aria-hidden>
              {[...projects, ...projects].map((p, i) => (
                <li key={i} className="flex items-center gap-14 whitespace-nowrap text-lg font-medium tracking-tight text-white/35">
                  {p.name.split(" — ")[0]}
                  <span className="size-1.5 rounded-full bg-lime/60" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────────────────── SERVICES ───────────────────────── */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Services"
            title={<>Everything you need to run your business <span className="accent">digitally.</span></>}
            action={<Button href="/services" variant="dark">All services</Button>}
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 0.05}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-ink/[0.08] bg-white p-3 transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.3)]"
                >
                  <ServiceArt kind={s.icon} />
                  <div className="flex items-center justify-between gap-4 px-3 pb-3 pt-5">
                    <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
                    <ArrowRight className="size-4 shrink-0 text-ink/40 transition-all group-hover:translate-x-1 group-hover:text-ink" aria-hidden />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────────────────── PRODUCTS ───────────────────────── */}
      <section className="dark-surface relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="grid-lines mask-radial absolute inset-0 opacity-60" aria-hidden />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="Our products"
            title={<>Software we built for the problems <span className="accent">we kept seeing.</span></>}
            intro="Four platforms born from real operations — order management, sales-to-delivery coordination, vendor finance and sports administration."
            action={<Button href="/products" variant="outline-light">All products</Button>}
          />
          <div className="mt-16">
            <StackedProducts products={products} />
          </div>
        </div>
      </section>

      {/* ───────────────────────── WORK (sticky 3D showcase) ───────────────────────── */}
      <section className="dark-surface relative border-t border-white/[0.06] bg-ink py-24 text-white sm:py-32">
        <div className="container-x">
          <SectionHeading
            dark
            eyebrow="Selected work · 119+ projects"
            title={<>Live platforms, <span className="accent text-lime">real businesses.</span></>}
            intro="Hospitals, IVF clinics, B2B suppliers, D2C brands and creative studios — a selection of platforms that are live today."
            action={<Button href="/work" variant="outline-light">All work</Button>}
          />
          <div className="mt-14 sm:mt-20">
            <WorkIndex projects={projects} />
          </div>
        </div>
      </section>

      {/* ───────────────────────── SHOPIFY RESULTS ───────────────────────── */}
      <ShopifyResults />

      {/* ───────────────────────── INDUSTRIES ───────────────────────── */}
      <section className="border-y border-ink/[0.07] bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Industries"
            title={<>Where we&apos;ve done <span className="accent">the work.</span></>}
            action={<Button href="/industries" variant="outline-dark">Explore industries</Button>}
          />
          <div className="mt-14">
            <IndustryCards />
          </div>
        </div>
      </section>

      {/* ───────────────────────── WHY ───────────────────────── */}
      <section className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Why Infrashyom" title={<>A technology partner, <span className="accent">not just a vendor.</span></>} align="center" />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <div className="group h-full rounded-2xl border border-ink/[0.08] bg-white p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.3)]">
                  <span className="grid size-14 place-items-center rounded-2xl bg-ink text-lime transition-transform duration-500 ease-out-expo group-hover:-rotate-6">
                    <r.icon className="size-6" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-7 text-lg font-semibold leading-snug tracking-tight">{r.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/55">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── TECH ───────────────────────── */}
      <section className="dark-surface bg-ink py-24 text-white sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            dark
            eyebrow="Technology"
            title={<>Modern, proven tools — <span className="accent text-lime">chosen for the job.</span></>}
          />
          <TechLogos />
        </div>
      </section>

      {/* ───────────────────────── PROCESS (pinned horizontal) ───────────────────────── */}
      <PinnedProcess steps={processSteps} />

      {/* ───────────────────────── FOUNDER ───────────────────────── */}
      <section className="dark-surface bg-ink py-24 text-white sm:py-32">
        <div className="container-x">
          <FounderFeature person={founder} />
        </div>
      </section>

      {/* ───────────────────────── TESTIMONIALS (verified only) ───────────────────────── */}
      {testimonials.length > 0 && (
        <section className="bg-paper py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Client voices" title="What our clients say" />
            <div className="mt-14 grid gap-5 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name} className="rounded-2xl border border-ink/[0.08] bg-white p-8">
                  <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 text-sm text-ink/60">
                    <strong className="text-ink">{t.name}</strong> · {t.role}, {t.company}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────────────────────── FAQ ───────────────────────── */}
      <section className="bg-paper py-24 sm:py-32">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="FAQ"
            title={<>Questions we <span className="accent">hear often.</span></>}
            intro="Can't find your answer? Ask us directly — we're happy to talk it through."
            action={<Button href="/contact" variant="dark">Ask a question</Button>}
            className="lg:flex-col lg:items-start"
          />
          <Reveal delay={0.05}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
