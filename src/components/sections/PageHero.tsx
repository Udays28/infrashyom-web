import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { HeroTitle } from "@/components/motion/HeroTitle";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: { label: string; href: string }[];
  children?: ReactNode;
}) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden border-b border-ink/[0.07] bg-white pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div aria-hidden className="dots absolute right-6 top-28 hidden size-36 text-ink/15 md:block" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink/45">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {i === all.length - 1 ? (
                  <span aria-current="page" className="text-ink/80">{c.label}</span>
                ) : (
                  <Link href={c.href} className="hover:text-ink">{c.label}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal>
          <p className="mt-8 inline-flex -rotate-2 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-[13px] font-semibold">
            <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-lime" />
            {eyebrow}
          </p>
          <HeroTitle className="mt-6 max-w-4xl text-[clamp(2.5rem,5.6vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-balance">
            {title}
          </HeroTitle>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/60 text-pretty">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
