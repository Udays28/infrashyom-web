"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Product } from "@/content/products";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { cn } from "@/lib/cn";

export function ProductShowcase({ products }: { products: Product[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const p = products[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <div role="tablist" aria-label="Products" className="flex flex-wrap gap-2">
          {products.map((prod, i) => (
            <button
              key={prod.slug}
              role="tab"
              id={`tab-${prod.slug}`}
              aria-selected={i === active}
              aria-controls={`panel-${prod.slug}`}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full border px-4 py-2 text-[14px] transition-all",
                i === active ? "border-lime bg-lime text-ink" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
              )}
            >
              {prod.name}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={p.slug}
            id={`panel-${p.slug}`}
            role="tabpanel"
            aria-labelledby={`tab-${p.slug}`}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-10"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">{p.category}</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{p.tagline}</h3>
            <p className="mt-5 text-[17px] leading-relaxed text-white/60">{p.summary}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {p.features.slice(0, 4).map((f) => (
                <li key={f.title} className="flex items-start gap-2.5 text-[15px] text-white/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden /> {f.title}
                </li>
              ))}
            </ul>
            <Link
              href={`/products/${p.slug}`}
              className="group mt-9 inline-flex items-center gap-2 text-[15px] font-medium text-lime"
            >
              Explore {p.name}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative">
        <div className="absolute inset-x-10 -bottom-10 top-10 bg-radial from-lime/10 to-transparent to-70%" aria-hidden />
        <AnimatePresence mode="wait">
          <motion.div
            key={p.slug}
            initial={reduce ? false : { opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <ProductMockup kind={p.mockup} />
          </motion.div>
        </AnimatePresence>
        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-wider text-white/30">Illustrative interface · sample data</p>
      </div>
    </div>
  );
}
