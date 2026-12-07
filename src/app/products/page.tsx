import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { products } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Products — Order, Delivery, Vendor & Sports Management Software",
  description:
    "FlowTrack order management, Trackify sales & delivery management with NimbusPost integration, Vendooos vendor & finance operations, and SportBuzz sports management — software products by Infrashyom.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & solutions"
        title={<>Platforms for the work <span className="accent text-lime">behind</span> the business</>}
        intro="Each product started as a real operational problem — orders, deliveries, vendors, tournaments. Use them as they are, or as the foundation for a system tailored to you."
        crumbs={[{ label: "Products", href: "/products" }]}
      />
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08}>
              <Link href={`/products/${p.slug}`} className="group block h-full overflow-hidden rounded-3xl bg-ink text-white">
                <div className="relative overflow-hidden px-6 pt-6 sm:px-10 sm:pt-10">
                  <div className="grid-lines absolute inset-0 opacity-60" aria-hidden />
                  <div className="relative translate-y-6 transition-transform duration-700 ease-out-expo group-hover:translate-y-2">
                    <ProductMockup kind={p.mockup} compact />
                  </div>
                </div>
                <div className="relative border-t border-white/[0.07] p-8 sm:p-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">{p.category}</p>
                  <div className="mt-3 flex items-start justify-between gap-4">
                    <h2 className="text-3xl font-semibold tracking-tight">{p.name}</h2>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 transition-all group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </div>
                  <p className="mt-3 text-[16px] leading-relaxed text-white/60">{p.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        title="See a product in action"
        body="Book a walkthrough and we'll show how the platform maps to your workflow — and what we'd tailor for you."
        primary={{ label: "Request a demo", href: "/contact?type=demo" }}
      />
    </>
  );
}
