import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/content/company";
import { cn } from "@/lib/cn";

export function StatsBand({ dark = true }: { dark?: boolean }) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-3xl border lg:grid-cols-4",
        dark ? "border-white/[0.08] bg-white/[0.08]" : "border-ink/[0.08] bg-ink/[0.08]",
      )}
    >
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06} className={cn("relative p-6 sm:p-9", dark ? "bg-ink" : "bg-white")}>
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className={cn("block text-[clamp(2.6rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em]", i === 0 && (dark ? "text-lime" : "text-ink"))}>
              <Counter to={s.value} suffix={s.suffix} />
            </span>
            <span className={cn("mt-4 block text-[15px] font-medium", dark ? "text-white" : "text-ink")}>{s.label}</span>
            <span className={cn("mt-1 block text-[13px]", dark ? "text-white/45" : "text-ink/50")}>{s.note}</span>
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}
