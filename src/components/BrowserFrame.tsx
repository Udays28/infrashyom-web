import Image from "next/image";
import { cn } from "@/lib/cn";

export function BrowserFrame({
  src,
  alt,
  url,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  url: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <figure className={cn("overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]", className)}>
      <div className="flex items-center gap-2 border-b border-black/[0.06] bg-paper-200 px-3 py-2">
        <span className="size-2 rounded-full bg-black/15" />
        <span className="size-2 rounded-full bg-black/15" />
        <span className="size-2 rounded-full bg-black/15" />
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-white px-3 py-0.5 font-mono text-[10px] text-ink/50">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </figure>
  );
}

export function PhoneFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]", className)}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.6rem]">
        <Image src={src} alt={alt} fill sizes="240px" className="object-cover object-top" />
      </div>
    </figure>
  );
}
