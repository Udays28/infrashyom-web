import Image from "next/image";
import type { Person } from "@/content/company";
import { stats } from "@/content/company";
import { site } from "@/content/site";
import { LinkedInIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ClipReveal } from "@/components/motion/ClipReveal";

/**
 * Founder feature, designed for a dark (bg-ink) section:
 * large serif statement → portrait + profile, company numbers and focus areas.
 */
export function FounderFeature({ person, headingLevel = "h2" }: { person: Person; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const first = person.name.split(" ")[0];
  const numbers = stats.slice(0, 3);

  return (
    <div>
      {/* statement */}
      <Reveal>
        <p className="eyebrow text-lime">
          <span className="size-1.5 rounded-full bg-lime" /> From the founder
        </p>
      </Reveal>
      {person.statement && (
        <Reveal delay={0.05}>
          <blockquote className="mt-8 max-w-5xl text-[clamp(2rem,4.6vw,4.25rem)] font-medium leading-[1.05] tracking-[-0.035em] text-white">
            <span className="accent text-lime">“</span>
            {person.statement}
            <span className="accent text-lime">”</span>
          </blockquote>
        </Reveal>
      )}

      <div className="mt-16 grid gap-12 border-t border-white/10 pt-16 lg:mt-24 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:pt-20">
        {/* portrait */}
        {person.photo && (
          <ClipReveal className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-800">
            <Image
              src={person.photo}
              alt={`Portrait of ${person.name}, ${person.role} of Infrashyom`}
              fill
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="object-cover object-[50%_28%]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
              {site.address.locality}, India
            </span>
          </ClipReveal>
        )}

        {/* profile */}
        <div className="flex flex-col">
          <Reveal>
            <H className="text-[clamp(2.4rem,4vw,3.75rem)] font-semibold leading-none tracking-[-0.045em] text-white">
              {person.name.split(" ")[0]} <span className="accent font-normal text-lime">{person.name.split(" ").slice(1).join(" ")}</span>
            </H>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.16em] text-white/45">
              {person.role} · {site.legalName}
            </p>
            {person.bio && <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-white/65">{person.bio}</p>}
          </Reveal>

          {/* numbers */}
          <Reveal delay={0.05}>
            <dl className="mt-10 grid grid-cols-3 border-y border-white/10">
              {numbers.map((s, i) => (
                <div key={s.label} className={i > 0 ? "border-l border-white/10 py-6 pl-5 sm:pl-8" : "py-6 pr-5"}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                      {s.value}
                      <span className="text-lime">{s.suffix}</span>
                    </span>
                    <span className="mt-1.5 block text-[13px] leading-snug text-white/45">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* focus */}
          {person.focus.length > 0 && (
            <Reveal delay={0.1}>
              <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">What {first} leads</p>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {person.focus.map((f, i) => (
                  <li key={f} className="flex items-baseline gap-4 border-b border-white/[0.07] py-3.5 text-[15px] text-white/80">
                    <span className="font-mono text-[11px] text-lime">{String(i + 1).padStart(2, "0")}</span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-10">
            <Button href="/contact?type=consultation" variant="lime">
              Book a call with {first}
            </Button>
            {person.linkedin && (
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-[15px] text-white transition-colors hover:border-white/60"
              >
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
            )}
            <a href={`mailto:${site.email}`} className="px-2 text-[15px] text-white/55 underline-offset-4 hover:text-white hover:underline">
              {site.email}
            </a>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
