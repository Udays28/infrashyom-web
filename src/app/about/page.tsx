import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/sections/Faq";
import { Counter } from "@/components/motion/Counter";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { team, values, engagementModels, faqs, stats } from "@/content/company";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata = pageMeta({
  title: "About Infrashyom: Software Engineering Company in Bhopal",
  description:
    "Infrashyom Nexus Pvt. Ltd. is a software engineering company in Bhopal, India, building operations software, web platforms and e-commerce for growing businesses.",
  path: "/about",
});

const noteColors = ["#fff3a8", "#f9a8d4", "#7dd3fc", "#86efac"];
const noteTilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
const ticketColors = ["#7dd3fc", "#c6ff00", "#fdba74"];

function Sticker({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("inline-flex -rotate-2 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-[13px] font-semibold", className)}>
      <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-lime" /> {children}
    </p>
  );
}

export default function AboutPage() {
  const founder = team[0];
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Made in Bhopal. <span className="accent">Done with spreadsheets.</span></>}
        intro={`${site.legalName} is a software company in ${site.address.locality}, ${site.address.region}. We build the websites, stores and systems that growing businesses run on.`}
        crumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Story */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Sticker>How it started</Sticker>
            <h2 className="mt-6 text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
              We came for the website. <span className="hl">We stayed</span> for the mess behind it.
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-ink/65">
              We started by building websites for hospitals, clinics and brands, and kept seeing the same thing behind them: orders in spreadsheets, deliveries over calls, payments in someone&apos;s notebook.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-ink/65">
              So we built the systems behind the storefront too. Today we do both: the face of a business and the software that runs it.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="relative pb-10 pr-6 sm:pb-16 sm:pr-12" aria-hidden>
            <div className="relative -rotate-1 overflow-hidden rounded-2xl border-[1.5px] border-ink bg-white shadow-[7px_7px_0_0_#0a0a0a]">
              <div className="flex items-center gap-1.5 border-b-[1.5px] border-ink px-3 py-2">
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#febc2e]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
              </div>
              <Image src="/work/lake-city-hospital.webp" alt="" width={1440} height={900} sizes="(min-width:1024px) 45vw, 90vw" className="block h-auto w-full" />
            </div>
            <div className="absolute bottom-0 right-0 aspect-[4/3] w-[48%] rotate-2 overflow-hidden rounded-2xl border-[1.5px] border-ink shadow-[6px_6px_0_0_#0a0a0a]">
              <ProductMockup kind="orders" compact className="h-full" />
            </div>
            <div className="absolute -left-3 bottom-0 w-[22%] -rotate-3 overflow-hidden rounded-[1.1rem] border-4 border-ink bg-ink shadow-[5px_5px_0_0_#0a0a0a] sm:-left-6">
              <div className="relative aspect-[390/844]">
                <Image src="/work/mummas-cart-mobile.webp" alt="" fill sizes="140px" className="object-cover object-top" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* One line */}
      <section className="dots relative overflow-hidden bg-lime py-20 text-ink sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-ink/60">Our whole job, in one line</p>
            <p className="mt-5 max-w-5xl font-display text-[clamp(2.2rem,5.4vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
              Replace the chaos with software people <span className="underline decoration-ink decoration-[6px] underline-offset-[10px]">actually enjoy</span> using.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Reveal className="-rotate-1 rounded-[1.5rem] border-[1.5px] border-ink bg-white p-7 shadow-[6px_6px_0_0_#0a0a0a] sm:p-9">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/50">Mission</p>
              <p className="mt-3 text-[clamp(1.15rem,1.8vw,1.4rem)] font-bold leading-snug tracking-[-0.02em]">
                Replace manual, scattered business processes with software that is simple to use and built to last.
              </p>
            </Reveal>
            <Reveal delay={0.06} className="rotate-1 rounded-[1.5rem] border-[1.5px] border-ink bg-ink p-7 text-white shadow-[6px_6px_0_0_rgba(10,10,10,0.35)] sm:p-9">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lime">Vision</p>
              <p className="mt-3 text-[clamp(1.15rem,1.8vw,1.4rem)] font-bold leading-snug tracking-[-0.02em]">
                Be the technology partner growing businesses in India and beyond trust to engineer their operations.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* House rules */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <Sticker>How we work</Sticker>
            <h2 className="mt-6 text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
              Our <span className="hl">house rules.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div
                  className={cn(
                    "relative h-full border-[1.5px] border-ink p-7 shadow-[5px_5px_0_0_#0a0a0a] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1",
                    noteTilts[i % noteTilts.length],
                  )}
                  style={{ backgroundColor: noteColors[i % noteColors.length] }}
                >
                  <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-white/70" />
                  <p className="font-mono text-[12px] font-bold text-ink/50">Rule {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-[1.6rem] font-extrabold leading-[1.05] tracking-[-0.04em]">{v.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="bg-ink py-20 text-white sm:py-24">
        <div className="container-x">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/45">So far</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className={cn("block font-display text-[clamp(3rem,6vw,5.5rem)] font-extrabold leading-none tracking-[-0.06em]", i % 2 === 0 ? "text-lime" : "text-white")}>
                    <Counter to={s.value} suffix={s.suffix} />
                  </span>
                  <span className="mt-3 block text-[16px] font-bold">{s.label}</span>
                  <span className="mt-1 block text-[13px] text-white/50">{s.note}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Founder */}
      <section id="leadership" className="scroll-mt-24 bg-paper py-20 sm:py-28">
        <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[460px]">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.5rem] border-[1.5px] border-ink bg-lime shadow-[8px_8px_0_0_#0a0a0a]">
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
              <Sticker>The founder</Sticker>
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

      {/* Ways to work together */}
      <section className="border-t-[1.5px] border-ink/10 bg-white py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <Sticker>Working together</Sticker>
            <h2 className="mt-6 text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
              Three ways in. <span className="hl">Pick one.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {engagementModels.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border-[1.5px] border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a] transition-transform duration-300 hover:-translate-y-1">
                  <div className="border-b-[1.5px] border-dashed border-ink p-7" style={{ backgroundColor: ticketColors[i % ticketColors.length] }}>
                    <p className="font-mono text-[12px] font-bold text-ink/55">Option {String.fromCharCode(65 + i)}</p>
                    <h3 className="mt-2 font-display text-[1.75rem] font-extrabold leading-[1.05] tracking-[-0.04em]">{m.title}</h3>
                    <p className="mt-2 text-[13px] font-semibold text-ink/70">Best for: {m.best}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[15px] leading-relaxed text-ink/65">{m.body}</p>
                    <ul className="mt-5 space-y-2">
                      {m.points.map((p) => (
                        <li key={p} className="flex items-center gap-2 text-[14px] font-semibold">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-lime">
                            <Check className="size-3" strokeWidth={3} aria-hidden />
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Sticker>FAQ</Sticker>
            <h2 className="mt-6 text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
              Good to <span className="hl">know.</span>
            </h2>
          </Reveal>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand title="Let's build something together" formLabel="Start a conversation" formHref="/contact" />
    </>
  );
}
