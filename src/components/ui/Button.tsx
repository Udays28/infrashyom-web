import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "lime" | "dark" | "outline-light" | "outline-dark" | "link";

const styles: Record<Variant, string> = {
  lime: "bg-lime text-ink",
  dark: "bg-ink text-paper hover:text-ink",
  "outline-light": "border border-white/20 text-white hover:border-white hover:text-ink",
  "outline-dark": "border border-ink/15 text-ink hover:border-ink hover:text-white",
  link: "px-0! py-0! text-current underline-offset-4 hover:underline",
};
const sweep: Record<Variant, string> = {
  lime: "bg-white",
  dark: "bg-lime",
  "outline-light": "bg-white",
  "outline-dark": "bg-ink",
  link: "hidden",
};

export function Button({
  href,
  children,
  variant = "lime",
  className,
  external,
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  arrow?: boolean;
}) {
  const cls = cn(
    "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-[15px] font-medium transition-[color,border-color] duration-500 ease-out-expo",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-out-expo group-hover:translate-y-0",
          sweep[variant],
        )}
      />
      <span className="relative">{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="relative size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
