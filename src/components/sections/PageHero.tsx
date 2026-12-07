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
    <section className="dark-surface relative overflow-hidden bg-ink pb-20 pt-36 text-white sm:pt-44">
      <div className="grid-lines mask-radial absolute inset-0" aria-hidden />
      <div
        className="absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 bg-radial from-lime/[0.07] to-transparent to-70%"
        aria-hidden
      />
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
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/45">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {i === all.length - 1 ? (
                  <span aria-current="page" className="text-white/80">{c.label}</span>
                ) : (
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal>
          <p className="eyebrow mt-10 text-lime">
            <span className="size-1.5 rounded-full bg-lime" />
            {eyebrow}
          </p>
          <HeroTitle className="mt-5 max-w-4xl text-h1 font-semibold text-balance">{title}</HeroTitle>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/60 text-pretty">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
