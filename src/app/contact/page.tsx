import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { LinkedInIcon, WhatsAppIcon, InstagramIcon } from "@/components/ui/Icons";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Faq } from "@/components/sections/Faq";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/company";

export const metadata = pageMeta({
  title: "Contact Us — Discuss Your Project",
  description: `Talk to Infrashyom about custom software, web development or e-commerce. Email ${site.email}, call ${site.phone}, or send a project enquiry.`,
  path: "/contact",
});

export default function ContactPage() {
  const channels = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: site.whatsappHref },
    { icon: LinkedInIcon, label: "LinkedIn", value: "Infrashyom", href: site.social.linkedin },
    { icon: InstagramIcon, label: "Instagram", value: "@infrashyom", href: site.social.instagram },
  ];
  const mapQuery = encodeURIComponent(
    [site.address.street, site.address.locality, site.address.region, site.address.countryCode].filter(Boolean).join(", "),
  );
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s build something <span className="accent">together.</span></>}
        intro="Tell us about your business and what you'd like to improve. We aim to reply to every enquiry within one business day."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Suspense fallback={<div className="h-[720px] rounded-3xl border border-ink/[0.08] bg-white" />}>
            <ContactForm services={services.map(({ slug, title }) => ({ slug, title }))} products={products.map(({ slug, name }) => ({ slug, name }))} />
          </Suspense>

          <aside className="space-y-6">
            <div className="rounded-3xl border-[1.5px] border-ink bg-lime p-8 shadow-[6px_6px_0_0_#0a0a0a]">
              <h2 className="text-xl font-semibold tracking-tight">Reach us directly</h2>
              <ul className="mt-6 divide-y divide-ink/10">
                {channels.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 py-4"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-white text-ink transition-colors group-hover:bg-ink group-hover:text-lime">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <span>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">{label}</span>
                        <span className="block text-[15px] font-semibold text-ink">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-ink/[0.08] bg-white p-8">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-ink/50" aria-hidden />
                <div>
                  <h2 className="font-semibold">Office</h2>
                  <p className="mt-1 text-[15px] text-ink/65">
                    {site.legalName}
                    <br />
                    {site.address.street && (<>{site.address.street}<br /></>)}
                    {site.address.locality}, {site.address.region}
                    {site.address.postalCode ? ` ${site.address.postalCode}` : ""}, {site.address.country}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-[14px] font-medium underline underline-offset-4"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <div className="mt-6 flex items-start gap-3 border-t border-ink/[0.07] pt-6">
                <Clock className="mt-0.5 size-5 shrink-0 text-ink/50" aria-hidden />
                <p className="text-[15px] text-ink/65">We aim to respond within one business day.</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-ink/[0.07] bg-paper py-16 sm:py-24">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="FAQ"
            title={<>Questions we <span className="accent">hear often.</span></>}
            intro="Still unsure? WhatsApp or call us — happy to talk it through."
            className="lg:flex-col lg:items-start"
          />
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
