"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Laptop, Smartphone } from "lucide-react";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

const groups = ["Healthcare", "E-commerce", "Production"] as const;
type Group = (typeof groups)[number] | "All";
type View = "laptop" | "phone";

const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const tilts = ["-rotate-[1.5deg]", "rotate-[1.2deg]", "rotate-[0.8deg]", "-rotate-[1deg]"];

function Stage({ project, view, priority }: { project: Project; view: View; priority?: boolean }) {
  const reduce = useReducedMotion();
  const name = project.name.split(" · ")[0];
  return (
    <div className="dots relative aspect-[16/11] overflow-hidden rounded-t-[1.6rem] border-b-[1.5px] border-ink" style={{ backgroundColor: project.accent }}>
      <AnimatePresence mode="wait" initial={false}>
        {view === "laptop" ? (
          <motion.div
            key="laptop"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-[6%] bottom-0 top-[8%] overflow-hidden rounded-t-xl border-[1.5px] border-b-0 border-ink bg-white shadow-[5px_5px_0_0_rgba(10,10,10,0.9)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-1.5"
          >
            <div className="flex items-center gap-2 border-b-[1.5px] border-ink bg-white px-3 py-2">
              <span className="flex gap-1">
                <span className="size-2 rounded-full bg-[#ff5f57]" />
                <span className="size-2 rounded-full bg-[#febc2e]" />
                <span className="size-2 rounded-full bg-[#28c840]" />
              </span>
              <span className="mx-auto truncate rounded-full bg-paper px-3 py-0.5 font-mono text-[10px] text-ink/55 sm:text-[11px]">{domain(project.url)}</span>
            </div>
            <Image
              src={`/work/${project.slug}.webp`}
              alt={`Homepage of ${name} on a laptop`}
              width={1440}
              height={900}
              sizes="(min-width: 1024px) 40vw, 90vw"
              priority={priority}
              className="block h-auto w-full"
            />
          </motion.div>
        ) : (
          <motion.div
            key="phone"
            initial={reduce ? false : { opacity: 0, y: 40, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            exit={reduce ? undefined : { opacity: 0, y: -24 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-[8%] h-[112%] -translate-x-1/2"
          >
            <div className="relative h-full aspect-[390/844] overflow-hidden rounded-[1.6rem] border-[5px] border-ink bg-ink shadow-[6px_6px_0_0_rgba(10,10,10,0.9)]">
              <span className="absolute left-1/2 top-1.5 z-10 h-3 w-12 -translate-x-1/2 rounded-full bg-ink" />
              <Image
                src={`/work/${project.slug}-mobile.webp`}
                alt={`Homepage of ${name} on a phone`}
                fill
                sizes="200px"
                className="rounded-[1.2rem] object-cover object-top"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The wall: real client sites pinned up, with a laptop/phone switch and industry stickers. */
export function WorkWall({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();
  const [group, setGroup] = useState<Group>("All");
  const [view, setView] = useState<View>("laptop");
  const count = (g: Group) => (g === "All" ? projects.length : projects.filter((p) => p.filters.includes(g)).length);
  const visible = group === "All" ? projects : projects.filter((p) => p.filters.includes(group));

  return (
    <div>
      {/* controls */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by industry" className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2 pt-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {(["All", ...groups] as const).map((g, i) => {
            const on = group === g;
            return (
              <button
                key={g}
                type="button"
                aria-pressed={on}
                onClick={() => setGroup(g)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border-[1.5px] border-ink px-4 py-2 text-[14px] font-bold transition-all duration-300",
                  i % 2 ? "rotate-1" : "-rotate-1",
                  on ? "bg-ink text-lime shadow-[3px_3px_0_0_#c6ff00]" : "bg-white hover:-translate-y-0.5 hover:bg-lime",
                )}
              >
                {g}
                <span className={cn("font-mono text-[11px]", on ? "text-lime/70" : "text-ink/40")}>{count(g)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[13px] font-semibold text-ink/50">See them on</span>
          <div role="group" aria-label="Device" className="relative inline-flex rounded-full border-[1.5px] border-ink bg-white p-1">
            {(["laptop", "phone"] as const).map((v) => {
              const on = view === v;
              const Icon = v === "laptop" ? Laptop : Smartphone;
              return (
                <button
                  key={v}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setView(v)}
                  className={cn("relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[14px] font-bold capitalize", on ? "text-ink" : "text-ink/50 hover:text-ink")}
                >
                  {on && (
                    <motion.span
                      layoutId="work-device-pill"
                      className="absolute inset-0 rounded-full bg-lime"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <Icon className="relative size-4" aria-hidden />
                  <span className="relative">{v}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects on {view}
      </p>

      {/* the wall */}
      <motion.ul layout={!reduce} className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => {
            const name = p.name.split(" · ")[0];
            return (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={cn(i % 2 === 1 && "md:translate-y-16")}
              >
                <article
                  className={cn(
                    "group relative rounded-[1.75rem] border-[1.5px] border-ink bg-white shadow-[7px_7px_0_0_#0a0a0a] transition-transform duration-500 hover:rotate-0",
                    tilts[i % tilts.length],
                  )}
                >
                  {/* tape */}
                  <span aria-hidden className={cn("absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-3 shadow-sm", p.accent === "#c6ff00" ? "bg-white/85" : "bg-lime/80")} />
                  {/* number */}
                  <span className="absolute -right-3 -top-3 z-10 grid size-12 place-items-center rounded-full border-[1.5px] border-ink bg-white font-display text-[15px] font-extrabold">
                    {String(projects.indexOf(p) + 1).padStart(2, "0")}
                  </span>

                  <Link href={`/work/${p.slug}`} aria-label={`Read the story: ${name}`} className="block">
                    <Stage project={p} view={view} priority={i < 2} />
                  </Link>

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
                      <span className="rounded-full border-[1.5px] border-ink px-2.5 py-0.5">{p.industry.split(" · ")[0]}</span>
                      <span className="rounded-full bg-paper px-2.5 py-0.5 text-ink/60">{p.platform}</span>
                      {p.location && <span className="rounded-full bg-paper px-2.5 py-0.5 text-ink/60">{p.location.split(",")[0]}</span>}
                    </div>
                    <h3 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-[1.05] tracking-[-0.04em]">{name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{p.summary}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/work/${p.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-lime transition-transform hover:-translate-y-0.5"
                      >
                        Read the story <ArrowRight className="size-4" aria-hidden />
                      </Link>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink px-4 py-2 text-[14px] font-semibold transition-colors hover:bg-lime"
                      >
                        Visit the site <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    </div>
                  </div>
                </article>
              </motion.li>
            );
          })}

          {/* the last tile: an invitation */}
          <motion.li
            key="more"
            layout={!reduce}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(visible.length % 2 === 1 && "md:translate-y-16")}
          >
            <div className="relative flex h-full min-h-[320px] -rotate-1 flex-col justify-between rounded-[1.75rem] border-[1.5px] border-ink bg-lime p-7 shadow-[7px_7px_0_0_#0a0a0a] sm:p-9">
              <div>
                <p className="font-display text-[clamp(3.5rem,7vw,5.5rem)] font-extrabold leading-none tracking-[-0.06em]">119+</p>
                <p className="mt-3 max-w-xs text-[clamp(1.2rem,2vw,1.5rem)] font-bold leading-snug tracking-[-0.02em]">
                  projects delivered. Only {projects.length} fit on this wall.
                </p>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink/70">
                  Want to see work from your industry? Ask us and we&apos;ll share the ones that match.
                </p>
              </div>
              <a
                href={`${site.whatsappHref}?text=${encodeURIComponent("Hi Infrashyom, can you show me projects similar to my business?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-semibold text-lime transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="size-4" /> Show me more
              </a>
            </div>
          </motion.li>
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
