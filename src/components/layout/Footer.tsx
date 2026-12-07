import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { Logo } from "./Logo";
import { BackToTop, BhopalClock } from "./FooterBits";
import { InstagramIcon, LinkedInIcon, XIcon, WhatsAppIcon } from "@/components/ui/Icons";

const company = [
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

/** Each letter hops on hover; "shyom" sits on the lime highlighter, like the logo. */
function Wordmark() {
  const hop = (word: string, offset = 0) =>
    word.split("").map((ch, i) => (
      <span
        key={i + offset}
        className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.34,1.6,0.64,1)] hover:-translate-y-[0.12em] hover:-rotate-6"
      >
        {ch}
      </span>
    ));
  return (
    <Link
      href="/"
      aria-label="Infrashyom home"
      className="font-display block select-none whitespace-nowrap text-center text-[min(15.5vw,14rem)] font-extrabold leading-[0.95] tracking-[-0.06em]"
    >
      <span aria-hidden>
        {hop("infra")}
        <span className="hl text-ink">{hop("shyom", 5)}</span>
      </span>
    </Link>
  );
}

/** A tiny chai cup with rising steam. */
function Chai() {
  return (
    <svg viewBox="0 0 32 32" className="size-6 text-lime" aria-hidden>
      <path className="steam" d="M11 9 C 9 7, 13 5, 11 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path className="steam [animation-delay:0.5s]" d="M16 9 C 14 7, 18 5, 16 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path className="steam [animation-delay:1s]" d="M21 9 C 19 7, 23 5, 21 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 12 H 26 L 24 26 Q 23.6 28 21.5 28 H 10.5 Q 8.4 28 8 26 Z" fill="currentColor" />
      <path d="M26 15 H 28 Q 30 15 30 17.5 Q 30 21 26 21" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function Footer() {
  const socials = [
    { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
    { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
    { label: "X (Twitter)", href: site.social.x, Icon: XIcon },
    { label: "WhatsApp", href: site.whatsappHref, Icon: WhatsAppIcon },
  ];
  return (
    <footer className="dark-surface relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="dots absolute right-6 top-10 h-28 w-40 text-white/10" />
      <div className="container-x relative pb-8 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-white/60">
              We build the software businesses run on: operations platforms, web applications and online stores.
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-white/75">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-lime">
                  <Mail className="size-4 shrink-0 text-lime" aria-hidden /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2.5 transition-colors hover:text-lime">
                  <Phone className="size-4 shrink-0 text-lime" aria-hidden /> {site.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="size-4 shrink-0 text-lime" aria-hidden /> {site.address.locality}, {site.address.region}
              </li>
            </ul>
            <ul className="mt-7 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border-[1.5px] border-white/15 text-white/75 transition-all hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-ink"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterCol title="Services" links={services.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))} className="lg:col-span-3 lg:col-start-6" />
          <FooterCol title="Products" links={products.map((p) => ({ label: p.name, href: `/products/${p.slug}` }))} className="lg:col-span-2" />
          <FooterCol title="Company" links={company} className="lg:col-span-2" />
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 text-[14px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
            <BhopalClock />
            <span className="inline-flex items-center gap-2">
              <Chai /> Made with chai in Bhopal
            </span>
          </div>
          <BackToTop />
        </div>

        <div className="mt-12">
          <Wordmark />
        </div>

        <div className="mt-10 flex flex-col gap-4 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName} All rights reserved.
            {site.cin ? ` CIN: ${site.cin}` : ""}
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-lime">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-lime">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link href="/sitemap.xml" className="transition-colors hover:text-lime">
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-lime">{title}</h3>
      <ul className="mt-5 space-y-3 text-[15px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white">
              <span className="h-[2px] w-0 bg-lime transition-all duration-300 group-hover:w-3" aria-hidden />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Rendered at build time; refreshed on each deploy. */
function CopyrightYear() {
  return <>{new Date().getFullYear()}</>;
}
