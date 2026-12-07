import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/content/site";

/** Closing lime band: one big friendly line and the three ways to reach us. */
export function CtaBand({
  title = "Chalo, baat karte hain.",
  body = "Tell us what's slowing your business down. We reply within one business day — no sales pressure.",
  formHref = "/contact",
  formLabel = "Send us your project details",
}: {
  title?: string;
  body?: string;
  formHref?: string;
  formLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-lime py-20 sm:py-28">
      <div aria-hidden className="dots absolute -left-6 top-8 h-32 w-48 text-ink/20" />
      <div aria-hidden className="dots absolute -right-4 bottom-8 h-40 w-40 text-ink/20" />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-4xl text-[clamp(2.4rem,6.4vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-[18px] leading-relaxed text-ink/75">{body}</p>
        </Reveal>
        <Reveal delay={0.08} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-[16px] font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp us
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-6 py-[14px] text-[16px] font-semibold transition-transform hover:-translate-y-0.5"
          >
            <Phone className="size-4" aria-hidden /> {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-6 py-[14px] text-[16px] font-semibold transition-transform hover:-translate-y-0.5"
          >
            <Mail className="size-4" aria-hidden /> {site.email}
          </a>
        </Reveal>
        <p className="mt-8 text-[14px] text-ink/60">
          Prefer a form?{" "}
          <Link href={formHref} className="font-semibold underline underline-offset-4">
            {formLabel}
          </Link>
        </p>
      </div>
    </section>
  );
}
