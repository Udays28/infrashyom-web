import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfter } from "@/components/products/BeforeAfter";
import { products } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Products: Order, Delivery, Vendor & Sports Management Software",
  description:
    "FlowTrack order management, Trackify sales & delivery management with NimbusPost integration, Vendooos vendor & finance operations, and SportBuzz sports management. Software products by Infrashyom.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & solutions"
        title={<>Four products. <span className="accent">Zero spreadsheets.</span></>}
        intro="Each one started as a real operational mess: orders, deliveries, vendors, tournaments. Drag the slider to see the before and after."
        crumbs={[{ label: "Products", href: "/products" }]}
      />
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x space-y-20 sm:space-y-28">
          {products.map((p, i) => (
            <div
              key={p.slug}
              className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
            >
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <p className="inline-flex -rotate-2 items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3.5 py-1.5 text-[13px] font-semibold">
                  <span className="size-2.5 rounded-full border-[1.5px] border-ink bg-lime" /> {p.category}
                </p>
                <h2 className="mt-5 text-[clamp(2.6rem,5vw,4.2rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
                  {p.name}
                  <span className="text-lime-700">.</span>
                </h2>
                <p className="mt-3 text-[clamp(1.2rem,2vw,1.5rem)] font-bold leading-snug tracking-[-0.02em]">{p.tagline}</p>
                <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink/65">{p.summary}</p>
                <Link
                  href={`/products/${p.slug}`}
                  className="group mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-lime transition-transform hover:-translate-y-0.5"
                >
                  See how {p.name} works
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </Reveal>
              <Reveal delay={0.08} className={i % 2 ? "lg:order-1" : ""}>
                <BeforeAfter product={p} />
                <p className="mt-4 text-center text-[13px] text-ink/45">Drag the handle. Illustrative screens.</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      <CtaBand
        title="See a product in action"
        body="Book a walkthrough and we'll show how the platform maps to your workflow, and what we'd tailor for you."
        formLabel="Request a demo" formHref="/contact?type=demo"
      />
    </>
  );
}
