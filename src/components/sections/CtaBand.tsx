import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TeamChat } from "@/components/sections/TeamChat";
import { site } from "@/content/site";

/** Closing lime band: a big friendly line, and a chat with the team that opens WhatsApp. */
export function CtaBand({
  title = "Chalo, baat karte hain.",
  body = "Tell us what's slowing your business down. We reply within one business day. No sales pressure.",
  formHref = "/contact",
  formLabel = "Send us your project details",
}: {
  title?: string;
  body?: string;
  formHref?: string;
  formLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-lime py-20 sm:py-24">
      <div aria-hidden className="dots absolute -left-6 top-8 h-32 w-48 text-ink/20" />
      <div aria-hidden className="dots absolute -right-4 bottom-8 h-40 w-40 text-ink/20" />
      <div className="container-x relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <Reveal>
          <h2 className="max-w-2xl text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance">{title}</h2>
          <p className="mt-6 max-w-lg text-[18px] leading-relaxed text-ink/75">{body}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-5 py-3 text-[15px] font-semibold transition-transform hover:-translate-y-0.5"
            >
              <Phone className="size-4" aria-hidden /> {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-5 py-3 text-[15px] font-semibold transition-transform hover:-translate-y-0.5"
            >
              <Mail className="size-4" aria-hidden /> {site.email}
            </a>
          </div>
          <p className="mt-6 text-[15px] text-ink/65">
            Prefer a form?{" "}
            <Link href={formHref} className="group inline-flex items-center gap-1 font-semibold text-ink underline underline-offset-4">
              {formLabel} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <TeamChat />
        </Reveal>
      </div>
    </section>
  );
}
