import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceArt } from "@/components/graphics/ServiceArt";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software Development & IT Services",
  description:
    "Custom software development, web applications, e-commerce, business automation, mobile apps and technology consulting from Infrashyom — a software development company in India.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Technology services built around <span className="accent text-lime">how your business runs</span></>}
        intro="We combine software engineering, web development and practical consulting to help businesses replace manual work with reliable digital systems."
        crumbs={[{ label: "Services", href: "/services" }]}
      />
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 2) * 0.05}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-ink/[0.08] bg-white p-3 transition-shadow duration-500 hover:shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]"
              >
                <ServiceArt kind={s.icon} className="h-52 sm:h-60" />
                <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-5">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-2xl font-semibold tracking-tight">{s.title}</h2>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/10 transition-all duration-500 group-hover:border-lime group-hover:bg-lime">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/55">{s.short}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.deliverables.map((d) => (
                      <li key={d.title} className="rounded-full bg-paper px-3 py-1.5 text-[13px] text-ink/70">
                        {d.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand
        title="Not sure which service you need?"
        body="Most projects span more than one. Describe the problem and we will recommend the right mix — honestly."
        primary={{ label: "Request a proposal", href: "/contact?type=proposal" }}
      />
    </>
  );
}
