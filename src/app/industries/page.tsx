import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { iconMap } from "@/components/ui/Icons";
import { industries } from "@/content/company";
import { getProject } from "@/content/projects";
import { getProduct } from "@/content/products";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata = pageMeta({
  title: "Industries: Healthcare, E-commerce, Retail, Sports & More",
  description:
    "Software and web development for healthcare providers, e-commerce and D2C brands, retail and fashion, sports organisations, startups and enterprises.",
  path: "/industries",
});

/** The everyday headache in each industry, in plain words, plus a colour of its own. */
const flavour: Record<string, { pain: string; color: string }> = {
  healthcare: { pain: "Patients keep calling to ask which doctor sits on which day.", color: "#7dd3fc" },
  ecommerce: { pain: "Orders on Shopify, tracking on WhatsApp, chaos in between.", color: "#fcd34d" },
  "retail-fashion": { pain: "Twelve vendors, three spreadsheets, and nobody knows who's been paid.", color: "#f9a8d4" },
  sports: { pain: "The fixtures live in a group chat with 200 unread messages.", color: "#86efac" },
  startups: { pain: "You have the idea. Now you need something real to show people.", color: "#fdba74" },
  enterprises: { pain: "Off-the-shelf software made you change how you work. It should be the other way round.", color: "#a5b4fc" },
  "creative-nonprofit": { pain: "Your work is brilliant. Your website doesn't show it.", color: "#d8b4fe" },
};

type Proof = { href: string; name: string; img: string | null; domain: string | null; mockup: "orders" | "delivery" | "vendors" | "sports" | null };

function proofsFor(ind: (typeof industries)[number]): Proof[] {
  return ind.proof
    .map((p) => {
      if (p.kind === "work") {
        const w = getProject(p.slug);
        return w && { href: `/work/${w.slug}`, name: w.name.split(" · ")[0], img: `/work/${w.slug}.webp`, domain: w.url.replace(/^https?:\/\//, "").replace(/\/$/, ""), mockup: null };
      }
      const pr = getProduct(p.slug);
      return pr && { href: `/products/${pr.slug}`, name: pr.name, img: null, domain: null, mockup: pr.mockup };
    })
    .filter(Boolean) as Proof[];
}

function ProofCard({ p, tilt }: { p: Proof; tilt: string }) {
  return (
    <Link
      href={p.href}
      className={cn(
        "group block overflow-hidden rounded-2xl border-[1.5px] border-ink bg-white shadow-[5px_5px_0_0_#0a0a0a] transition-transform duration-500 hover:-translate-y-1 hover:rotate-0",
        tilt,
      )}
    >
      {p.img ? (
        <>
          <div className="flex items-center gap-1.5 border-b-[1.5px] border-ink px-3 py-1.5">
            <span className="size-1.5 rounded-full bg-[#ff5f57]" />
            <span className="size-1.5 rounded-full bg-[#febc2e]" />
            <span className="size-1.5 rounded-full bg-[#28c840]" />
            <span className="ml-1 truncate font-mono text-[10px] text-ink/50">{p.domain}</span>
          </div>
          <Image src={p.img} alt={`${p.name} website`} width={1440} height={900} sizes="(min-width:1024px) 22vw, 45vw" className="block h-auto w-full" />
        </>
      ) : (
        <div className="relative aspect-[16/10] bg-ink">
          <div className="absolute inset-x-3 bottom-0 top-3">
            <ProductMockup kind={p.mockup!} compact className="h-full rounded-b-none" />
          </div>
        </div>
      )}
      <span className="flex items-center justify-between gap-2 border-t-[1.5px] border-ink px-3 py-2 text-[13px] font-bold">
        <span className="truncate">
          {p.name}
          <span className="ml-1.5 font-medium text-ink/45">{p.img ? "· client" : "· our product"}</span>
        </span>
        <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={<>Find yourself <span className="accent">on this page.</span></>}
        intro="Every industry has its own daily headache. Tap yours and see how we fix it, with real work to prove it."
        crumbs={[{ label: "Industries", href: "/industries" }]}
      >
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {industries.map((i, n) => (
            <li key={i.slug}>
              <a
                href={`#${i.slug}`}
                style={{ backgroundColor: flavour[i.slug]?.color }}
                className={cn(
                  "inline-block rounded-full border-[1.5px] border-ink px-4 py-2 text-[14px] font-bold transition-transform hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_#0a0a0a]",
                  n % 2 ? "rotate-1" : "-rotate-1",
                )}
              >
                {i.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x space-y-12 sm:space-y-16">
          {industries.map((ind, idx) => {
            const Icon = iconMap[ind.icon];
            const f = flavour[ind.slug] ?? { pain: ind.headline, color: "#c6ff00" };
            const proof = proofsFor(ind);
            const flip = idx % 2 === 1;
            return (
              <Reveal key={ind.slug}>
                <article
                  id={ind.slug}
                  className="relative scroll-mt-28 overflow-hidden rounded-[2rem] border-[1.5px] border-ink shadow-[7px_7px_0_0_#0a0a0a]"
                  style={{ backgroundColor: f.color }}
                >
                  <div aria-hidden className="dots pointer-events-none absolute -right-6 -top-6 size-48 opacity-60" />
                  <div className="relative grid grid-cols-[minmax(0,1fr)] gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:p-14">
                    <div className={cn(flip && "lg:order-2")}>
                      <div className="flex items-center gap-3">
                        <span className="grid size-12 shrink-0 place-items-center rounded-2xl border-[1.5px] border-ink bg-white">
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <span className="font-mono text-[12px] font-bold text-ink/50">{String(idx + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}</span>
                      </div>
                      <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">{ind.name}</h2>

                      {/* the headache */}
                      <div className="relative mt-7 max-w-md">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">Sound familiar?</p>
                        <p className="mt-2 rounded-2xl rounded-tl-sm border-[1.5px] border-ink bg-white px-5 py-4 text-[clamp(1.05rem,1.6vw,1.25rem)] font-bold leading-snug tracking-[-0.01em] shadow-[4px_4px_0_0_#0a0a0a]">
                          &ldquo;{f.pain}&rdquo;
                        </p>
                      </div>

                      <p className="mt-8 text-[16px] font-semibold leading-relaxed">{ind.headline}.</p>
                      <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink/70">{ind.body}</p>

                      <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">What we build</p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {ind.needs.map((n) => (
                          <li key={n} className="flex items-start gap-2 text-[14px] font-semibold">
                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-lime">
                              <Check className="size-3" strokeWidth={3} aria-hidden />
                            </span>
                            {n}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {proof.length > 0 && (
                      <div className={cn("flex flex-col justify-center", flip && "lg:order-1")}>
                        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">Proof, not promises</p>
                        <div className={cn("grid gap-5", proof.length > 1 && "grid-cols-2")}>
                          {proof.map((p, i) => (
                            <div key={p.href} className={cn(proof.length === 3 && i === 0 && "col-span-2", proof.length === 1 && "max-w-md")}>
                              <ProofCard p={p} tilt={i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"} />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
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
