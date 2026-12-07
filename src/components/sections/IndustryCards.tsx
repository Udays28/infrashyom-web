import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/company";
import { getProject } from "@/content/projects";
import { getProduct } from "@/content/products";
import { iconMap } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Clean industry grid: bold icon graphic, name and the real clients/products
 * behind it. Cards invert to ink on hover.
 */
export function IndustryCards() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {industries.map((ind, i) => {
        const Icon = iconMap[ind.icon];
        const names = ind.proof
          .map((p) => (p.kind === "work" ? getProject(p.slug)?.name.split(" · ")[0].replace(" Mother & Cardiac Care", "") : getProduct(p.slug)?.name))
          .filter(Boolean)
          .join(" · ");
        const featured = i === 0;
        return (
          <Reveal as="li" key={ind.slug} delay={(i % 4) * 0.05} className={cn(featured && "col-span-2")}>
            <Link
              href={`/industries#${ind.slug}`}
              className={cn(
                "group relative flex h-full min-h-[190px] flex-col overflow-hidden rounded-2xl border p-5 transition-colors duration-500 sm:min-h-[230px] sm:p-7",
                featured
                  ? "border-ink bg-ink text-white"
                  : "border-ink/[0.08] bg-paper text-ink hover:border-ink hover:bg-ink hover:text-white",
              )}
            >
              {/* watermark graphic */}
              <Icon
                aria-hidden
                strokeWidth={1}
                className={cn(
                  "pointer-events-none absolute -bottom-6 -right-6 size-36 transition-all duration-700 ease-out-expo group-hover:-rotate-6 group-hover:scale-110 sm:size-44",
                  featured ? "text-lime/15" : "text-ink/[0.06] group-hover:text-lime/15",
                )}
              />
              <div className="relative flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-lime text-ink sm:size-12">
                  <Icon className="size-5" aria-hidden />
                </span>
                <ArrowUpRight
                  className={cn(
                    "size-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                    featured ? "text-lime" : "text-ink/30 group-hover:text-lime",
                  )}
                  aria-hidden
                />
              </div>
              <div className="relative mt-auto pt-8">
                <h3 className={cn("font-semibold leading-tight tracking-tight", featured ? "text-2xl sm:text-3xl" : "text-[17px] sm:text-xl")}>{ind.name}</h3>
                {featured && <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/60">{ind.headline}</p>}
                {names && (
                  <p className={cn("mt-2 line-clamp-2 text-[12px] leading-snug sm:text-[13px]", featured ? "text-lime/80" : "text-ink/45 group-hover:text-white/55")}>
                    {names}
                  </p>
                )}
              </div>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
