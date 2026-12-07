import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

// All slugs are prerendered via generateStaticParams; params are read at the page level.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMeta({ title: `${p.name} — Case Study`, description: p.summary, path: `/work/${p.slug}` });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  const facts = [
    { k: "Industry", v: p.industry },
    ...(p.location ? [{ k: "Location", v: p.location }] : []),
    { k: "Platform", v: p.platform },
    ...(p.role ? [{ k: "Our role", v: p.role }] : []),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${p.name} — case study`,
          about: p.overview,
          url: `${site.url}/work/${p.slug}`,
          creator: { "@id": `${site.url}/#organization` },
          mainEntityOfPage: p.url,
        }}
      />
      <PageHero
        eyebrow={p.industry}
        title={p.name}
        intro={p.summary}
        crumbs={[
          { label: "Work", href: "/work" },
          { label: p.name, href: `/work/${p.slug}` },
        ]}
      >
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.k} className="bg-white p-5">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">{f.k}</dt>
              <dd className="mt-2 text-[15px] text-ink/90">{f.v}</dd>
            </div>
          ))}
          <div className="bg-white p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">Live site</dt>
            <dd className="mt-2">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[15px] font-semibold underline decoration-lime decoration-[3px] underline-offset-4">
                {p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </dd>
          </div>
        </dl>
      </PageHero>

      <section className="bg-paper pt-12 sm:pt-16">
        <div className="container-x">
          <Reveal>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink/[0.04] ring-1 ring-ink/[0.06]">
              <Image
                src={`/work/${p.slug}.webp`}
                alt={`${p.name} website homepage on desktop`}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <h2 className="text-h2 font-semibold">Overview</h2>
          </Reveal>
          <Reveal delay={0.05} className="space-y-10">
            <p className="text-xl leading-relaxed text-ink/80">{p.overview}</p>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime-700">Business objective</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-ink/70">{p.objective}</p>
            </div>
            {p.challenges.length > 0 && (
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime-700">Challenges addressed</h3>
                <ul className="mt-3 space-y-2">
                  {p.challenges.map((c) => (
                    <li key={c} className="flex gap-3 text-[16px] leading-relaxed text-ink/70">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink/30" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime-700">Solution</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-ink/70">{p.solution}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-ink/[0.07] bg-white py-20 text-ink sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-ink/60"><span className="size-1.5 rounded-full bg-lime-600" /> Key functionality</p>
            <h2 className="mt-4 text-h2 font-semibold">What the platform does</h2>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {p.highlights.map((h, i) => (
              <Reveal as="li" key={h} delay={(i % 3) * 0.05} className="flex items-start gap-3 bg-white p-6">
                <Check className="mt-0.5 size-5 shrink-0 text-ink" aria-hidden />
                <span className="text-[16px] text-ink/80">{h}</span>
              </Reveal>
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button href={p.url} variant="dark">Visit live website</Button>
            <Button href="/contact" variant="outline-dark">Discuss a similar project</Button>
          </div>
        </div>
      </section>

      <nav aria-label="More case studies" className="border-b border-ink/[0.07] bg-white">
        <div className="container-x grid sm:grid-cols-2">
          <Link href={`/work/${prev.slug}`} className="group flex items-center gap-4 border-ink/[0.07] py-10 sm:border-r sm:pr-8">
            <ArrowLeft className="size-5 text-ink/40 transition-transform group-hover:-translate-x-1" aria-hidden />
            <span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">Previous</span>
              <span className="mt-1 block text-xl font-semibold tracking-tight">{prev.name}</span>
            </span>
          </Link>
          <Link href={`/work/${next.slug}`} className="group flex items-center justify-end gap-4 border-t border-ink/[0.07] py-10 text-right sm:border-t-0 sm:pl-8">
            <span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">Next</span>
              <span className="mt-1 block text-xl font-semibold tracking-tight">{next.name}</span>
            </span>
            <ArrowRight className="size-5 text-ink/40 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </nav>

      <CtaBand />
    </>
  );
}
