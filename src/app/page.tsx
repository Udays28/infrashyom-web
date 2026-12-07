import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ShopifyResults } from "@/components/sections/ShopifyResults";
import { CtaBand } from "@/components/sections/CtaBand";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WorkChats } from "@/components/work/WorkChats";
import { ProcessRoad } from "@/components/sections/ProcessRoad";
import { ServicePicker } from "@/components/sections/ServicePicker";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      {/* ───────── 1 · Hero: say hello ───────── */}
      <section className="relative overflow-hidden bg-white pt-[72px]">
        <div className="container-x grid gap-10 pb-16 pt-10 sm:pt-14 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12 lg:py-12">
          <div className="relative">
            <Reveal>
              <p className="inline-flex -rotate-2 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-[13px] font-semibold">
                <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-lime" /> 119+ projects shipped
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-7 text-[clamp(3rem,7vw,6.2rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
                Excel se <span className="hl">chhutkara.</span>
                <span className="mt-4 block text-[0.48em] font-bold leading-[1.05] tracking-[-0.035em] text-ink/85">
                  Software that runs your business, so you don&apos;t have to chase it.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-lg text-[18px] leading-relaxed text-ink/65">
                <span className="relative mr-2 inline-block size-9 -translate-y-0.5 overflow-hidden rounded-full border-[1.5px] border-ink bg-lime align-middle lg:hidden">
                  <Image src="/team/uday-sharma-cutout.webp" alt="" fill sizes="36px" className="object-cover object-top" />
                </span>
                Hi, I&apos;m Uday. My team and I build custom software, websites and Shopify stores for growing businesses, so
                the work runs on a system, not on your phone.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-[16px] font-semibold text-lime transition-colors hover:bg-lime hover:text-ink"
                >
                  Let&apos;s talk <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink/15 px-6 py-[14px] text-[16px] font-semibold transition-colors hover:border-ink"
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp us
                </a>
              </div>
              <p className="mt-5 text-[13px] text-ink/45">We reply within one business day · Bhopal, India</p>
            </Reveal>
            {/* hand-drawn arrow towards the photo */}
            <svg
              aria-hidden
              viewBox="0 0 120 60"
              className="pointer-events-none absolute -right-4 top-[46%] hidden w-28 text-ink/70 lg:block xl:-right-10"
            >
              <path d="M4 40 C 30 6, 70 4, 104 26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M92 16 L105 27 L89 31" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <Reveal delay={0.1} className="relative">
            <div className="relative mx-auto aspect-[4/4.4] w-full max-w-[520px] overflow-hidden rounded-[2.5rem] bg-lime">
              <div aria-hidden className="dots absolute right-6 top-6 size-28 text-ink/25" />
              <div aria-hidden className="dots absolute bottom-24 left-5 h-20 w-16 text-ink/20" />
              <Image
                src="/team/uday-sharma-cutout.webp"
                alt="Uday Sharma, founder of Infrashyom"
                fill
                priority
                sizes="(min-width: 1024px) 520px, 92vw"
                className="object-contain object-bottom"
              />
            </div>
            <span className="absolute -left-1 bottom-10 -rotate-6 rounded-full border-[1.5px] border-ink bg-white px-4 py-2 text-[14px] font-semibold shadow-[4px_4px_0_0_#0a0a0a] sm:-left-4">
              Uday · Founder, Bhopal
            </span>
            <span className="absolute right-2 top-10 rotate-[5deg] rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-lime sm:-right-3">
              50+ happy clients
            </span>
          </Reveal>
        </div>
      </section>

      {/* ───────── 2 · Work collage ───────── */}
      <section className="bg-white pb-24 pt-10 sm:pb-32">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[1] tracking-[-0.045em]">
              Live, and <span className="hl">working hard.</span>
            </h2>
            <p className="mt-4 text-[17px] text-ink/60">Every project starts with a message. Here&apos;s how a few of them went.</p>
          </Reveal>

          <WorkChats />

          <div className="mt-20 flex flex-col items-center gap-3 text-center">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink px-6 py-3.5 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-lime"
            >
              See all our work <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <p className="text-[12px] text-ink/40">Chats are illustrative. The projects and live sites are real.</p>
          </div>
        </div>
      </section>

      {/* ───────── 3 · What we build: pick your headache ───────── */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[1] tracking-[-0.045em]">
                What&apos;s your <span className="hl">headache?</span>
              </h2>
              <p className="mt-4 text-[17px] text-ink/60">Pick one and we&apos;ll show you how we fix it.</p>
            </div>
            <Link href="/services" className="group inline-flex items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline">
              All services <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
          <ServicePicker />
        </div>
      </section>

      {/* ───────── 4 · Proof ───────── */}
      <ShopifyResults />

      {/* ───────── 5 · How it works ───────── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-4xl text-center">
            <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[1] tracking-[-0.045em] text-balance">
              How it works, <span className="hl">no jargon.</span>
            </h2>
            <p className="mt-4 text-[17px] text-ink/60">Four stops, one road. Sit back, we&apos;ll drive.</p>
          </Reveal>
          <ProcessRoad />
        </div>
      </section>

      {/* ───────── 6 · Let's talk ───────── */}
      <CtaBand />
    </>
  );
}
