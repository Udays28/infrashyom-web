import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Plug, Info } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { getProduct, products } from "@/content/products";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

// All slugs are prerendered via generateStaticParams; params are read at the page level.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMeta({ title: `${p.name} — ${p.category}`, description: p.summary, path: `/products/${p.slug}` });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const others = products.filter((o) => o.slug !== p.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.name,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: p.summary,
          url: `${site.url}/products/${p.slug}`,
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <PageHero
        eyebrow={p.category}
        title={
          <>
            {p.name}
            <span className="text-lime">.</span>
            <span className="mt-3 block text-white/45">{p.tagline}</span>
          </>
        }
        intro={p.summary}
        crumbs={[
          { label: "Products", href: "/products" },
          { label: p.name, href: `/products/${p.slug}` },
        ]}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href={`/contact?type=demo&product=${p.slug}`}>Request a demo</Button>
          <Button href="#how-it-works" variant="outline-light" arrow={false}>How it works</Button>
        </div>
        <Reveal delay={0.15} y={40} className="relative mt-16">
          <div className="absolute inset-x-20 -bottom-10 top-20 bg-radial from-lime/10 to-transparent to-70%" aria-hidden />
          <ProductMockup kind={p.mockup} className="relative mx-auto max-w-4xl" />
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-wider text-white/30">Illustrative interface · sample data</p>
        </Reveal>
      </PageHero>

      {/* Problem / solution */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-lime-700"><span className="size-1.5 rounded-full bg-lime-600" /> The problem</p>
            <h2 className="mt-4 text-h2 font-semibold text-balance">{p.problem.title}</h2>
            <ul className="mt-8 space-y-3">
              {p.problem.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-[16px] leading-relaxed text-ink/70">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink/30" /> {pt}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl bg-ink p-8 text-white sm:p-10">
              <p className="eyebrow text-lime"><span className="size-1.5 rounded-full bg-lime" /> The solution</p>
              <p className="mt-6 text-xl leading-relaxed text-white/85 sm:text-2xl">{p.solution}</p>
              <div className="mt-10 grid grid-cols-2 gap-3">
                {p.benefits.map((b) => (
                  <div key={b} className="rounded-xl border border-white/10 p-4 text-[14px] leading-snug text-white/70">{b}</div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Workflow */}
      <section id="how-it-works" className="scroll-mt-24 border-y border-ink/[0.07] bg-white py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-lime-700"><span className="size-1.5 rounded-full bg-lime-600" /> Workflow</p>
            <h2 className="mt-4 text-h2 font-semibold">How {p.name} works</h2>
          </Reveal>
          <ol className="relative mt-14 grid gap-4 md:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
            {p.workflow.map((w, i) => (
              <Reveal as="li" key={w.step} delay={i * 0.06}>
                <div className="relative h-full rounded-2xl border border-ink/[0.08] bg-paper p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full bg-ink font-mono text-[12px] text-lime">{i + 1}</span>
                    <h3 className="text-lg font-semibold tracking-tight">{w.step}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/65">{w.detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section className="dark-surface bg-ink py-20 text-white sm:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-lime"><span className="size-1.5 rounded-full bg-lime" /> Capabilities</p>
              <h2 className="mt-4 text-h2 font-semibold">What&apos;s inside</h2>
            </div>
            {p.integrations.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {p.integrations.map((it) => (
                  <li key={it.name} className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-2 text-[14px] text-lime">
                    <Plug className="size-4" aria-hidden /> {it.name}
                    <span className="text-white/45">· {it.note}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05} className="bg-ink p-8">
                <Check className="size-5 text-lime" aria-hidden />
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/55">{f.body}</p>
              </Reveal>
            ))}
          </div>
          {!p.featuresConfirmed && (
            <p className="mt-8 flex items-start gap-2 text-[13px] text-white/40">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              Capabilities describe the product&apos;s scope. Exact configuration varies by deployment — request a walkthrough to see it live.
            </p>
          )}
        </div>
      </section>

      {/* Audience */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-h2 font-semibold">Built for</h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {p.audience.map((a) => (
                <li key={a} className="rounded-full border border-ink/10 bg-white px-4 py-2 text-[15px]">{a}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">Explore other products</h2>
            <ul className="mt-5 divide-y divide-ink/[0.08] border-y border-ink/[0.08]">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/products/${o.slug}`} className="group flex items-center justify-between py-5">
                    <span>
                      <span className="block text-lg font-semibold tracking-tight">{o.name}</span>
                      <span className="block text-[14px] text-ink/50">{o.category}</span>
                    </span>
                    <ArrowUpRight className="size-5 text-ink/35 group-hover:text-ink" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={`See ${p.name} with your own workflow`}
        body="We'll walk you through the platform and discuss how it can be configured or extended for your business."
        primary={{ label: "Request a demo", href: `/contact?type=demo&product=${p.slug}` }}
        secondary={{ label: "Talk to our team", href: "/contact" }}
      />
    </>
  );
}
