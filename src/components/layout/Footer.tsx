import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { Logo } from "./Logo";
import { InstagramIcon, LinkedInIcon, XIcon, WhatsAppIcon } from "@/components/ui/Icons";

const company = [
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const socials = [
    { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
    { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
    { label: "X (Twitter)", href: site.social.x, Icon: XIcon },
    { label: "WhatsApp", href: site.whatsappHref, Icon: WhatsAppIcon },
  ];
  return (
    <footer className="dark-surface relative overflow-hidden bg-ink text-white">
      <div className="container-x relative pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/55">
              We build the software businesses run on — operations platforms, web applications and online stores, engineered in India for clients everywhere.
            </p>
            <ul className="mt-8 flex gap-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-lime hover:text-lime"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterCol title="Services" links={services.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))} className="lg:col-span-2" />
          <FooterCol title="Products" links={products.map((p) => ({ label: p.name, href: `/products/${p.slug}` }))} className="lg:col-span-2" />
          <FooterCol title="Company" links={company} className="lg:col-span-2" />

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">Get in touch</h3>
            <ul className="mt-5 space-y-3 text-[14px] text-white/70">
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-lime">
                  <Mail className="size-4 shrink-0" aria-hidden /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-lime">
                  <Phone className="size-4 shrink-0" aria-hidden /> {site.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="size-4 shrink-0" aria-hidden /> {site.address.locality}, {site.address.region}
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-20 select-none text-center text-[clamp(4rem,17vw,15rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.04]"
        >
          infrashyom
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.07] pt-8 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {site.legalName}. All rights reserved.
            {site.cin ? ` CIN: ${site.cin}` : ""}
          </p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of Use</Link></li>
            <li><Link href="/sitemap.xml" className="hover:text-white">Sitemap</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">{title}</h3>
      <ul className="mt-5 space-y-3 text-[14px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/70 transition-colors hover:text-lime">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Captured into the static shell at build time; refreshed on each deploy. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
