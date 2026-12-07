import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, X } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ShopifyResults } from "@/components/sections/ShopifyResults";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { getService, services } from "@/content/services";
import { getProject } from "@/content/projects";
import { getProduct } from "@/content/products";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

// All slugs are prerendered via generateStaticParams; params are read at the page level.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { ...pageMeta({ title: s.title, description: s.short, path: `/services/${s.slug}` }), keywords: s.keywords };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const proof = s.proof
    .map((p) => {
      if (p.kind === "work") {
        const w = getProject(p.slug);
        return w && { href: `/work/${w.slug}`, name: w.name, label: w.industry };
      }
      const pr = getProduct(p.slug);
      return pr && { href: `/products/${pr.slug}`, name: pr.name, label: pr.category };
    })
    .filter(Boolean) as { href: string; name: string; label: string }[];

  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.intro,
          serviceType: s.title,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
          url: `${site.url}/services/${s.slug}`,
        }}
      />
      <PageHero
        eyebrow="Service"
        title={s.title}
        intro={s.intro}
        crumbs={[
          { label: "Services", href: "/services" },
          { label: s.title, href: `/services/${s.slug}` },
        ]}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={`/contact?service=${s.slug}`}>Discuss your project</Button>
          <Button href="/work" variant="outline-light">See our work</Button>
        </div>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-h2 font-semibold">Sound familiar?</h2>
            <p className="mt-4 text-lg text-ink/60">The problems we hear most often before a {s.title.toLowerCase()} engagement.</p>
          </Reveal>
          <ul className="space-y-3">
            {s.problems.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 0.05}>
                <div className="flex items-start gap-4 rounded-2xl border border-ink/[0.08] bg-white p-5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink/[0.06]">
                    <X className="size-3.5 text-ink/60" aria-hidden />
                  </span>
                  <span className="text-[16px] leading-relaxed text-ink/80">{p}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="dark-surface bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-lime"><span className="size-1.5 rounded-full bg-lime" /> What we deliver</p>
            <h2 className="mt-4 max-w-2xl text-h2 font-semibold">How we solve it</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-2">
            {s.deliverables.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05} className="bg-ink p-8 sm:p-10">
                <span className="font-mono text-[12px] text-lime">0{i + 1}</span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">{d.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {s.slug === "ecommerce-development" && <ShopifyResults />}

      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-3">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight">Business benefits</h2>
            <ul className="mt-6 space-y-3">
              {s.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[15px] text-ink/75">
                  <Check className="mt-0.5 size-4 shrink-0 text-lime-700" aria-hidden /> {b}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-2xl font-semibold tracking-tight">Technologies</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {s.tech.map((t) => (
                <li key={t} className="rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-[14px] text-ink/75">{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-2xl font-semibold tracking-tight">Related work</h2>
            {proof.length ? (
              <ul className="mt-6 divide-y divide-ink/[0.08] border-y border-ink/[0.08]">
                {proof.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="group flex items-center justify-between gap-4 py-4">
                      <span>
                        <span className="block font-medium">{p.name}</span>
                        <span className="block text-[13px] text-ink/50">{p.label}</span>
                      </span>
                      <ArrowUpRight className="size-4 text-ink/40 transition-colors group-hover:text-ink" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-[15px] text-ink/60">
                Ask us for relevant examples — <Link href="/contact" className="underline underline-offset-4">get in touch</Link>.
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <section className="bg-paper pb-4">
        <div className="container-x">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">Other services</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group flex h-full items-center justify-between rounded-2xl border border-ink/[0.08] bg-white p-6 hover:border-ink/30">
                  <span className="font-medium">{o.title}</span>
                  <ArrowUpRight className="size-4 text-ink/40 group-hover:text-ink" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={`Let's talk about your ${s.title.toLowerCase()} needs`}
        primary={{ label: "Request a proposal", href: `/contact?type=proposal&service=${s.slug}` }}
      />
    </>
  );
}
