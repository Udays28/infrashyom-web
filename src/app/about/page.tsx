import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { team, values, engagementModels, faqs } from "@/content/company";
import { StatsBand } from "@/components/sections/StatsBand";
import { Faq } from "@/components/sections/Faq";
import Image from "next/image";
import { Target, ShieldCheck, Users, Infinity as InfinityIcon } from "lucide-react";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

const valueIcons = [Target, ShieldCheck, Users, InfinityIcon];

export const metadata = pageMeta({
  title: "About Infrashyom — Software Engineering Company in Indore",
  description:
    "Infrashyom Nexus Pvt. Ltd. is a software engineering company in Indore, India, building operations software, web platforms and e-commerce for growing businesses.",
  path: "/about",
});

export default function AboutPage() {
  const founder = team[0];
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>We build the software <span className="accent">businesses run on.</span></>}
        intro={`${site.legalName} is a software engineering company based in ${site.address.locality}, ${site.address.region}. We design and develop operations platforms, web applications and online stores for businesses that are ready to stop running on spreadsheets.`}
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Story */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-lime-700"><span className="size-1.5 rounded-full bg-lime-600" /> Our story</p>
            <h2 className="mt-4 text-h2 font-semibold">From client websites to <span className="accent">business platforms.</span></h2>
            <p className="mt-6 text-[17px] leading-relaxed text-ink/65">
              We started by building websites for hospitals, clinics and brands — and kept seeing the same mess behind them: orders in spreadsheets, deliveries over calls.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/65">
              So we built the systems behind the storefront too. Today we do both: the face of a business and the software that runs it.
            </p>
          </Reveal>
          {/* collage: website → phone → operations software */}
          <Reveal delay={0.08} className="relative pb-10 pr-6 sm:pb-16 sm:pr-12" aria-hidden>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.4)] ring-1 ring-ink/10">
              <Image src="/work/lake-city-hospital.webp" alt="" fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover object-top" />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[4/3] w-[48%] overflow-hidden rounded-2xl shadow-2xl">
              <ProductMockup kind="orders" compact className="h-full" />
            </div>
            <div className="absolute -left-3 bottom-0 w-[22%] overflow-hidden rounded-[1.1rem] border-4 border-ink bg-ink shadow-2xl sm:-left-6">
              <div className="relative aspect-[390/844]">
                <Image src="/work/mummas-cart-mobile.webp" alt="" fill sizes="140px" className="object-cover object-top" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / vision */}
      <section className="bg-lime py-20 text-ink sm:py-28">
        <div className="container-x grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-2">
          <Reveal className="bg-white p-10 sm:p-14">
            <p className="eyebrow text-ink"><span className="size-1.5 rounded-full bg-ink" /> Mission</p>
            <p className="mt-6 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
              To replace manual, fragmented business processes with software that is simple to use and built to last.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="bg-white p-10 sm:p-14">
            <p className="eyebrow text-ink"><span className="size-1.5 rounded-full bg-ink" /> Vision</p>
            <p className="mt-6 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
              To be the technology partner growing businesses in India — and beyond — trust to engineer their operations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values + approach */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Core values" title={<>How we work <span className="accent">with clients.</span></>} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-ink/[0.08] bg-white p-7">
                  {(() => {
                    const VIcon = valueIcons[i % valueIcons.length];
                    return (
                      <span className="grid size-12 place-items-center rounded-full bg-lime text-ink">
                        <VIcon className="size-5" aria-hidden />
                      </span>
                    );
                  })()}
                  <h3 className="mt-6 text-lg font-semibold tracking-tight">{v.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y border-ink/[0.07] bg-white py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Capabilities"
            title={<>What we bring <span className="accent">to the table.</span></>}
            intro="Strategy, design, engineering and support under one roof."
          />
        </div>
        <div className="container-x mt-16">
          <StatsBand dark={false} />
        </div>
      </section>


      {/* Founder */}
      <section id="leadership" className="scroll-mt-24 bg-paper py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[460px]">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.5rem] bg-lime">
              <div aria-hidden className="dots absolute right-6 top-6 size-24 text-ink/25" />
              <Image
                src="/team/uday-sharma-cutout.webp"
                alt={`${founder.name}, ${founder.role} of Infrashyom`}
                fill
                sizes="(min-width: 1024px) 460px, 92vw"
                className="object-contain object-bottom"
              />
            </div>
            <span className="absolute -left-2 bottom-10 -rotate-6 rounded-full border-[1.5px] border-ink bg-white px-4 py-2 text-[14px] font-semibold shadow-[4px_4px_0_0_#0a0a0a] sm:-left-5">
              {founder.role} · {site.address.locality}
            </span>
          </Reveal>
          <div>
            <Reveal>
              <p className="inline-flex -rotate-2 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-[13px] font-semibold">
                <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-lime" /> The founder
              </p>
              <h2 className="mt-6 text-[clamp(2.6rem,5.6vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
                Hi, I&apos;m <span className="hl">{founder.name.split(" ")[0]}.</span>
              </h2>
              {founder.statement && (
                <p className="mt-6 max-w-xl text-[clamp(1.2rem,2vw,1.5rem)] font-medium leading-snug tracking-[-0.02em]">{founder.statement}</p>
              )}
              {founder.bio && <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink/65">{founder.bio}</p>}
            </Reveal>
            {founder.focus.length > 0 && (
              <Reveal delay={0.05}>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {founder.focus.map((f) => (
                    <li key={f} className="rounded-full border-[1.5px] border-ink/15 bg-white px-4 py-2 text-[14px] font-medium">
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            <Reveal delay={0.1} className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/contact?type=consultation" variant="dark">
                Book a call with {founder.name.split(" ")[0]}
              </Button>
              <a href={`mailto:${site.email}`} className="px-2 text-[15px] font-medium text-ink/60 underline-offset-4 hover:text-ink hover:underline">
                {site.email}
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="How we engage" title="Flexible ways to work together" />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {engagementModels.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-ink/15 bg-white p-8">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">Best for · {m.best}</span>
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight">{m.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/60">{m.body}</p>
                  </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="FAQ" title="Good to know" />
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title="Let's build something together" formLabel="Start a conversation" formHref="/contact" />
    </>
  );
}
