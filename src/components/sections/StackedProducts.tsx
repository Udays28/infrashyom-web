"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import type { Product } from "@/content/products";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { useMediaQuery } from "@/lib/useMediaQuery";

/** Product cards that pin and stack as you scroll; earlier cards recede in depth. */
export function StackedProducts({ products }: { products: Product[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {products.map((p, i) => (
        <Card key={p.slug} p={p} i={i} n={products.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function Card({ p, i, n, progress }: { p: Product; i: number; n: number; progress: MotionValue<number> }) {
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reduce = useReducedMotion() || !desktop;
  const target = 1 - (n - i - 1) * 0.05;
  const scale = useTransform(progress, [i / n, 1], [1, target]);
  const brightness = useTransform(progress, [i / n, 1], [1, 1 - (n - i - 1) * 0.18]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);
  return (
    <div className="relative flex items-start justify-center pb-6 lg:sticky lg:top-28 lg:min-h-[78vh] lg:pb-10" style={{ zIndex: i + 1 }}>
      <motion.article
        style={reduce ? undefined : { scale, filter, top: i * 24 }}
        className="relative w-full origin-top overflow-hidden rounded-[2rem] border border-white/10 bg-ink-800 text-white shadow-[0_-30px_80px_-30px_rgba(0,0,0,0.8)]"
      >
        <div className="grid-lines absolute inset-0 opacity-50" aria-hidden />
        <div className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[12px] text-lime">0{i + 1}</span>
              <span className="h-px w-10 bg-white/20" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">{p.category}</span>
            </div>
            <h3 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              {p.name}
              <span className="text-lime">.</span>
            </h3>
            <p className="mt-3 text-xl text-white/70">{p.tagline}</p>
            <p className="mt-5 text-[16px] leading-relaxed text-white/55">{p.summary}</p>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {p.features.slice(0, 4).map((f) => (
                <li key={f.title} className="flex items-start gap-2 text-[14px] text-white/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden /> {f.title}
                </li>
              ))}
            </ul>
            <Link
              href={`/products/${p.slug}`}
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-[14px] font-medium text-ink transition-colors hover:bg-white"
            >
              Explore {p.name}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
          <div className="[perspective:1400px]">
            <div className="transition-transform duration-700 ease-out-expo [transform:rotateY(-8deg)_rotateX(4deg)] hover:[transform:rotateY(0)_rotateX(0)]">
              <ProductMockup kind={p.mockup} />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
