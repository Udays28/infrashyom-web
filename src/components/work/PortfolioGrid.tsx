"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Filter, Project } from "@/content/projects";
import type { Product } from "@/content/products";
import { ProjectCard } from "./ProjectCard";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { cn } from "@/lib/cn";

type Item =
  | { kind: "project"; key: string; filters: Filter[]; project: Project }
  | { kind: "product"; key: string; filters: Filter[]; product: Product };

export function PortfolioGrid({ projects, products, filters }: { projects: Project[]; products: Product[]; filters: Filter[] }) {
  const reduce = useReducedMotion();
  const items: Item[] = useMemo(
    () => [
      ...projects.map((p) => ({ kind: "project" as const, key: p.slug, filters: p.filters, project: p })),
      ...products.map((p) => ({
        kind: "product" as const,
        key: p.slug,
        filters: ["Business Management Software", "Enterprise Solutions"] as Filter[],
        product: p,
      })),
    ],
    [projects, products],
  );
  // only show filters that have at least one item — no empty categories
  const available = filters.filter((f) => items.some((i) => i.filters.includes(f)));
  const [active, setActive] = useState<Filter | "All">("All");
  const visible = active === "All" ? items : items.filter((i) => i.filters.includes(active));

  return (
    <div>
      <div role="group" aria-label="Filter by industry" className="-mx-5 flex max-w-[calc(100%+2.5rem)] gap-1.5 overflow-x-auto rounded-full px-5 [scrollbar-width:none] sm:mx-0 sm:max-w-full sm:flex-wrap md:inline-flex md:border md:border-ink/[0.08] md:bg-white/70 md:p-1.5 md:backdrop-blur">
        {(["All", ...available] as const).map((f) => {
          const count = f === "All" ? items.length : items.filter((i) => i.filters.includes(f)).length;
          const on = active === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={(e) => {
                setActive(f);
                e.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
              }}
              className={cn(
                "relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-ink/10 px-4 py-2 text-[14px] transition-colors duration-300 md:border-transparent",
                on ? "text-white" : "text-ink/60 hover:text-ink",
              )}
            >
              {on && (
                <motion.span
                  layoutId="work-filter-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{f}</span>
              <span className={cn("relative font-mono text-[11px]", on ? "text-lime" : "text-ink/35")}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} items
      </p>
      <motion.ul layout={!reduce} className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.li
              key={item.key}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {item.kind === "project" ? (
                <ProjectCard project={item.project} />
              ) : (
                <Link href={`/products/${item.product.slug}`} className="group block" data-cursor="View" aria-label={`${item.product.name} — view product`}>
                  <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-ink">
                    <div className="absolute inset-x-8 bottom-0 top-10 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]">
                      <ProductMockup kind={item.product.mockup} compact className="h-full rounded-b-none" />
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-[-0.02em]">{item.product.name}</h3>
                      <p className="mt-1 text-[14px] text-ink/50">Product · {item.product.category}</p>
                    </div>
                    <ArrowUpRight
                      className="mt-1 size-5 shrink-0 text-ink/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden
                    />
                  </div>
                </Link>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
