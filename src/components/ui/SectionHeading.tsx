import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark,
  align = "left",
  className,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        <p className={cn("eyebrow", dark ? "text-lime" : "text-lime-700")}>
          <span className={cn("size-1.5 rounded-full", dark ? "bg-lime" : "bg-lime-600")} />
          {eyebrow}
        </p>
        <h2 className={cn("mt-4 text-h2 font-semibold text-balance", dark ? "text-white" : "text-ink")}>{title}</h2>
        {intro && (
          <p className={cn("mt-5 text-lg leading-relaxed text-pretty", dark ? "text-white/60" : "text-ink/60")}>{intro}</p>
        )}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  );
}
