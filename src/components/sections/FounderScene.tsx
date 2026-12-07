import Image from "next/image";
import { Check } from "lucide-react";
import type { Person } from "@/content/company";
import { stats } from "@/content/company";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";

const promises = ["We build products, not just projects", "Honest scope and a demo every week", "Still here after launch"];

/** Marigold = people. A short, personal hello from the founder. */
export function FounderScene({ person }: { person: Person }) {
  const first = person.name.split(" ")[0];
  return (
    <section className="relative overflow-hidden bg-marigold py-20 text-ink sm:py-28">
      <div aria-hidden className="absolute -right-10 top-10 hidden grid-cols-6 gap-3 opacity-40 lg:grid">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="size-2 rounded-full bg-ink/40" />
        ))}
      </div>
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {person.photo && (
          <Reveal className="relative mx-auto w-full max-w-[420px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink ring-[6px] ring-ink">
              <Image
                src={person.photo}
                alt={`${person.name}, ${person.role} of Infrashyom`}
                fill
                sizes="(min-width: 1024px) 420px, 90vw"
                className="object-cover object-[50%_28%]"
              />
            </div>
            <span className="absolute -bottom-4 -left-3 rotate-[-4deg] rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-white shadow-lg sm:-left-6">
              {person.role} · {site.address.locality}
            </span>
          </Reveal>
        )}

        <div>
          <Reveal>
            <p className="eyebrow text-ink/70">
              <span className="size-1.5 rounded-full bg-ink" /> The person you&apos;ll work with
            </p>
            <h2 className="mt-5 text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              Hi, I&apos;m {first}.
            </h2>
            {person.statement && <p className="mt-6 max-w-xl text-[clamp(1.2rem,2vw,1.6rem)] leading-snug tracking-[-0.02em]">{person.statement}</p>}
          </Reveal>

          <Reveal delay={0.05}>
            <ul className="mt-8 space-y-3">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[16px] font-medium">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-marigold">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
              {stats.slice(0, 3).map((s) => (
                <div key={s.label} className="rounded-2xl bg-ink/[0.08] p-4">
                  <dd className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                    {s.value}
                    {s.suffix}
                  </dd>
                  <dt className="mt-1 text-[12px] leading-snug text-ink/70">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/contact?type=consultation" variant="dark">
              Book a call with {first}
            </Button>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3.5 text-[15px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-marigold"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp {first}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
