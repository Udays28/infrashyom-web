import Link from "next/link";
import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";

export function Logo({ className, onClick, draw }: { className?: string; onClick?: () => void; draw?: boolean }) {
  return (
    <Link href="/" onClick={onClick} className={cn("group inline-flex items-center gap-2.5 text-white", className)} aria-label="Infrashyom — home">
      <LogoMark className="w-11" draw={draw} />
      <span className="text-[20px] font-semibold tracking-[-0.04em]">infrashyom</span>
    </Link>
  );
}
