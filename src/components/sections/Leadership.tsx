import Image from "next/image";
import type { Person } from "@/content/company";
import { LinkedInIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

/** Renders only the fields that exist — never invents bios or links. */
export function PersonCard({ person, large, index = 0 }: { person: Person; large?: boolean; index?: number }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/[0.08] bg-white">
        <div className={cn("relative overflow-hidden bg-ink", large ? "aspect-[4/4.2]" : "aspect-square")}>
          {person.photo ? (
            <Image
              src={person.photo}
              alt={`Portrait of ${person.name}`}
              fill
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
            />
          ) : (
            <div className="grid-lines absolute inset-0 grid place-items-center">
              <span className={cn("font-semibold tracking-[-0.06em] text-white/90", large ? "text-8xl" : "text-6xl")}>
                {initials(person.name)}
                <span className="text-lime">.</span>
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{person.name}</h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-lime-700">{person.role}</p>
            </div>
            {person.linkedin && (
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${person.name} on LinkedIn`}
                className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/10 text-ink/60 transition-colors hover:border-ink hover:text-ink"
              >
                <LinkedInIcon className="size-4" />
              </a>
            )}
          </div>
          {person.bio && <p className="mt-4 text-[15px] leading-relaxed text-ink/60">{person.bio}</p>}
          {person.statement && (
            <blockquote className="mt-5 border-l-2 border-lime pl-4 text-[15px] italic leading-relaxed text-ink/75">“{person.statement}”</blockquote>
          )}
          {person.focus.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {person.focus.map((f) => (
                <li key={f} className="rounded-full bg-paper-200 px-2.5 py-1 text-[12px] text-ink/65">{f}</li>
              ))}
            </ul>
          )}
        </div>
      </article>
    </Reveal>
  );
}
