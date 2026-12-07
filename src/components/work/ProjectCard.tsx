import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

/** Clean portfolio card: one screenshot, name, industry and platform. */
export function ProjectCard({
  project,
  className,
  priority,
  tone = "light",
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Link
      href={`/work/${project.slug}`}
     
      className={cn("group block focus-visible:outline-offset-4", className)}
      aria-label={`${project.name} — view case study`}
    >
      <div className={cn("relative aspect-[16/11] overflow-hidden rounded-2xl", dark ? "bg-white/[0.04] ring-1 ring-white/10" : "bg-ink/[0.04] ring-1 ring-ink/[0.06]")}>
        <Image
          src={`/work/${project.slug}.webp`}
          alt={`Homepage of ${project.name}`}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          priority={priority}
          className="object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">{project.name.split(" — ")[0]}</h3>
          <p className={cn("mt-1 text-[14px]", dark ? "text-white/50" : "text-ink/50")}>
            {project.industry.split(" — ")[0]} · {project.platform}
          </p>
        </div>
        <ArrowUpRight
          className={cn(
            "mt-1 size-5 shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
            dark ? "text-white/40 group-hover:text-lime" : "text-ink/40 group-hover:text-ink",
          )}
          aria-hidden
        />
      </div>
    </Link>
  );
}
