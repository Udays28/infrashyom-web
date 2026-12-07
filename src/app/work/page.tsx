import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PortfolioGrid } from "@/components/work/PortfolioGrid";
import { filters, projects } from "@/content/projects";
import { products } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work — Portfolio & Case Studies",
  description:
    "Hospital and clinic websites, B2B healthcare platforms, Shopify stores and business software built by Infrashyom. Explore live projects and case studies.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={<>Live platforms for <span className="accent text-lime">real businesses.</span></>}
        intro="119+ projects delivered for 50+ clients across healthcare, commerce, retail, sports and creative industries. Here is a selection of live platforms — filter by industry, open a case study, or visit the site yourself."
        crumbs={[{ label: "Work", href: "/work" }]}
      />
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x">
          <PortfolioGrid projects={projects} products={products} filters={filters} />
        </div>
      </section>
      <CtaBand title="Want your business here next?" primary={{ label: "Let's build something together", href: "/contact" }} />
    </>
  );
}
