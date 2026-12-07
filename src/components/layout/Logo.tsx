import Link from "next/link";
import { cn } from "@/lib/cn";

/** Wordmark: "infra" + "shyom" marked with the lime highlighter. */
export function Logo({ className, onClick, tone = "dark" }: { className?: string; onClick?: () => void; tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Infrashyom — home"
      className={cn(
        "font-display inline-flex text-[24px] font-extrabold leading-none tracking-[-0.045em]",
        tone === "light" ? "text-white" : "text-ink",
        className,
      )}
    >
      infra<span className="hl text-ink">shyom</span>
    </Link>
  );
}
