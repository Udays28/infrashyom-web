import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className={cn("group inline-flex items-center gap-3", className)} aria-label="Infrashyom — home">
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
        <Image src="/logo.png" alt="" width={40} height={37} priority className="h-8 w-auto" />
      </span>
      <span className="text-[19px] font-semibold tracking-[-0.03em] text-white">
        infra<span className="text-lime">shyom</span>
      </span>
    </Link>
  );
}
