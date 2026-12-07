import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { WorkWall } from "@/components/work/WorkWall";
import { projects } from "@/content/projects";
import { products } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work: Portfolio & Case Studies",
  description:
    "Hospital and clinic websites, B2B healthcare platforms, Shopify stores and business software built by Infrashyom. Explore live projects and case studies.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={<>Real sites. Real businesses. <span className="accent">All live.</span></>}
        intro="Every project on this wall is up and running right now. Flip to phone view, read the story behind each one, or go visit the site yourself."
        crumbs={[{ label: "Work", href: "/work" }]}
      />
      <section className="bg-paper pb-28 pt-16 sm:pb-36 sm:pt-24">
        <div className="container-x">
          <WorkWall projects={projects} />

          <div className="mt-28 flex flex-col gap-5 rounded-[1.75rem] border-[1.5px] border-dashed border-ink/30 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink/45">Also built by us</p>
              <p className="mt-1 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold tracking-[-0.03em]">Our own products.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {products.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-white px-4 py-2 text-[14px] font-bold transition-all hover:-translate-y-0.5 hover:bg-lime"
                >
                  {p.name} <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Want your business on this wall next?" formLabel="Let's build something together" formHref="/contact" />
    </>
  );
}
