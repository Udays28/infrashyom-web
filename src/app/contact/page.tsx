import { Suspense } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { BhopalClock } from "@/components/layout/FooterBits";
import { LinkedInIcon, WhatsAppIcon, InstagramIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/services";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Faq } from "@/components/sections/Faq";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/content/company";
import { cn } from "@/lib/cn";

export const metadata = pageMeta({
  title: "Contact Us: Discuss Your Project",
  description: `Talk to Infrashyom about custom software, web development or e-commerce. Email ${site.email}, call ${site.phone}, or send a project enquiry.`,
  path: "/contact",
});

const next = [
  { n: "1", title: "You send", body: "A form, a WhatsApp, a voice note. Whatever is easiest.", color: "#7dd3fc" },
  { n: "2", title: "We reply", body: "Within one business day, with real questions, not a sales script.", color: "#fff3a8" },
  { n: "3", title: "We talk it through", body: "A quick call to understand the problem. No commitment.", color: "#f9a8d4" },
];

export default function ContactPage() {
  const ways = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: "Chat with us",
      note: "The quickest way to reach us",
      href: `${site.whatsappHref}?text=${encodeURIComponent("Hi Infrashyom, I'd like to talk about a project.")}`,
      cls: "bg-lime",
      tilt: "-rotate-1",
    },
    { icon: Phone, label: "Call", value: site.phone, note: "Rather talk? Ring us", href: site.phoneHref, cls: "bg-[#7dd3fc]", tilt: "rotate-1" },
    { icon: Mail, label: "Email", value: site.email, note: "For the detailed version", href: `mailto:${site.email}`, cls: "bg-[#f9a8d4]", tilt: "-rotate-1" },
  ];
  const mapQuery = encodeURIComponent(
    [site.address.street, site.address.locality, site.address.region, site.address.countryCode].filter(Boolean).join(", "),
  );
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Say hi. <span className="accent">Your way.</span></>}
        intro="WhatsApp, call, email or the form below. Every message reaches a real person, and we reply within one business day."
        crumbs={[{ label: "Contact", href: "/contact" }]}
      />

      {/* pick a way */}
      <section className="bg-paper pt-14 sm:pt-20">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {ways.map(({ icon: Icon, label, value, note, href, cls, tilt }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(
                "group relative flex min-w-0 flex-col rounded-[1.75rem] border-[1.5px] border-ink p-6 shadow-[6px_6px_0_0_#0a0a0a] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 sm:p-7",
                cls,
                tilt,
              )}
            >
              <span className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl border-[1.5px] border-ink bg-white">
                  <Icon className="size-5" aria-hidden />
                </span>
                <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
              <span className="mt-8 text-[12px] font-bold uppercase tracking-[0.16em] text-ink/55">{label}</span>
              <span className="mt-1 truncate font-display text-[clamp(1.3rem,2vw,1.6rem)] font-extrabold tracking-[-0.03em]">{value}</span>
              <span className="mt-1 text-[14px] text-ink/65">{note}</span>
            </a>
          ))}
        </div>
      </section>

      {/* the form */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 className="mb-7 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold leading-none tracking-[-0.045em]">
              Or tell us <span className="hl">properly.</span>
            </h2>
            <Suspense fallback={<div className="h-[720px] rounded-[2rem] border-[1.5px] border-ink bg-white" />}>
              <ContactForm services={services.map(({ slug, title }) => ({ slug, title }))} products={products.map(({ slug, name }) => ({ slug, name }))} />
            </Suspense>
          </div>

          <aside className="space-y-10 lg:pt-[4.5rem]">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink/45">What happens next</p>
              <ol className="mt-5 space-y-5">
                {next.map((s, i) => (
                  <Reveal as="li" key={s.n} delay={i * 0.06}>
                    <div
                      className={cn("flex gap-4 border-[1.5px] border-ink p-5 shadow-[4px_4px_0_0_#0a0a0a]", i % 2 ? "rotate-1" : "-rotate-1")}
                      style={{ backgroundColor: s.color }}
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-white font-display text-[17px] font-extrabold">{s.n}</span>
                      <span>
                        <span className="block font-display text-[1.2rem] font-extrabold tracking-[-0.03em]">{s.title}</span>
                        <span className="mt-1 block text-[14px] leading-snug text-ink/75">{s.body}</span>
                      </span>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            <div className="rounded-[1.75rem] border-[1.5px] border-ink bg-white p-7">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-lime">
                  <MapPin className="size-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-[1.2rem] font-extrabold tracking-[-0.03em]">Find us in {site.address.locality}</h2>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink/65">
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
                    className="mt-3 inline-flex items-center gap-1 text-[14px] font-bold underline decoration-lime decoration-[3px] underline-offset-4"
                  >
                    Open in Google Maps <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                </div>
              </div>
              <div className="mt-6 border-t-[1.5px] border-dashed border-ink/20 pt-5 text-[14px] text-ink/60">
                <BhopalClock timeClassName="text-ink" />
              </div>
              <div className="mt-5 flex gap-2.5">
                {[
                  { icon: LinkedInIcon, label: "LinkedIn", href: site.social.linkedin },
                  { icon: InstagramIcon, label: "Instagram", href: site.social.instagram },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-10 place-items-center rounded-full border-[1.5px] border-ink transition-colors hover:bg-lime"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t-[1.5px] border-ink/10 bg-white py-16 sm:py-24">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
        <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
              Questions we <span className="hl">hear often.</span>
            </h2>
            <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-ink/60">Still unsure? WhatsApp or call us. Happy to talk it through.</p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
