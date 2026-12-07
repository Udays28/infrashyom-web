import Link from "next/link";
import Image from "next/image";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { cn } from "@/lib/cn";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { iconMap } from "@/components/ui/Icons";
import { industries } from "@/content/company";
import { getProject } from "@/content/projects";
import { getProduct } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries — Healthcare, E-commerce, Retail, Sports & More",
  description:
    "Software and web development for healthcare providers, e-commerce and D2C brands, retail and fashion, sports organisations, startups and enterprises.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={<>Deep in the details of <span className="accent">your industry</span></>}
        intro="Good software understands the business it serves. Here is where we have built — and what we have learned."
        crumbs={[{ label: "Industries", href: "/industries" }]}
      >
        <ul className="mt-10 flex flex-wrap gap-2">
          {industries.map((i) => (
            <li key={i.slug}>
              <a href={`#${i.slug}`} className="inline-block rounded-full border-[1.5px] border-ink/15 bg-white px-4 py-2 text-[14px] font-medium text-ink/75 transition-colors hover:border-ink hover:bg-lime hover:text-ink">
                {i.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x space-y-6">
          {industries.map((ind) => {
            const Icon = iconMap[ind.icon];
            const proof = ind.proof
              .map((p) => {
                if (p.kind === "work") {
                  const w = getProject(p.slug);
                  return w && { href: `/work/${w.slug}`, name: w.name.split(" — ")[0], img: `/work/${w.slug}.webp`, mockup: null };
                }
                const pr = getProduct(p.slug);
                return pr && { href: `/products/${pr.slug}`, name: pr.name, img: null, mockup: pr.mockup };
              })
              .filter(Boolean) as { href: string; name: string; img: string | null; mockup: "orders" | "delivery" | "vendors" | "sports" | null }[];
            return (
              <Reveal key={ind.slug}>
                <article id={ind.slug} className="scroll-mt-28 grid gap-8 rounded-3xl border border-ink/[0.08] bg-white p-3 lg:grid-cols-[1fr_1.15fr]">
                  <div className="flex flex-col p-5 sm:p-8">
                    <div className="flex items-center gap-4">
                      <span className="grid size-12 place-items-center rounded-full bg-lime text-ink">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <h2 className="text-3xl font-semibold tracking-tight">{ind.name}</h2>
                    </div>
                    <p className="mt-6 text-xl font-medium leading-snug tracking-tight">{ind.headline}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {ind.needs.map((n) => (
                        <li key={n} className="flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-[13px] text-ink/70">
                          <Check className="size-3.5 text-lime-700" aria-hidden /> {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {proof.length > 0 && (
                    <div className={cn("grid gap-3", proof.length > 1 && "grid-cols-2", proof.length === 3 && "grid-rows-2")}>
                      {proof.map((p, i) => (
                        <Link
                          key={p.href}
                          href={p.href}
                          className={cn(
                            "group relative block min-h-[180px] overflow-hidden rounded-2xl bg-ink",
                            proof.length === 3 && i === 0 && "row-span-2",
                            proof.length === 1 && "min-h-[260px]",
                          )}
                        >
                          {p.img ? (
                            <Image src={p.img} alt={`${p.name} website`} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" />
                          ) : (
                            <div className="absolute inset-x-4 bottom-0 top-5 transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
                              <ProductMockup kind={p.mockup!} compact className="h-full rounded-b-none" />
                            </div>
                          )}
                          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-[14px] font-medium text-white">
                            {p.name}
                            <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CtaBand title="Don't see your industry?" body="The problems are often the same: scattered data, manual hand-offs, no visibility. Tell us about yours." />
    </>
  );
}
