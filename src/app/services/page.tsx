import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ServiceMenu } from "@/components/sections/ServiceMenu";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software Development & IT Services",
  description:
    "Custom software development, web applications, e-commerce, business automation, mobile apps and technology consulting from Infrashyom, a software development company in India.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Pick what you need. <span className="accent">We&apos;ll build it.</span></>}
        intro="Six things we do really well. Add the ones that fit, send the list to Uday, and we&apos;ll take it from there."
        crumbs={[{ label: "Services", href: "/services" }]}
      />
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x">
          <ServiceMenu />
        </div>
      </section>
      <CtaBand
        title="Not sure which service you need?"
        body="Most projects span more than one. Describe the problem and we will recommend the right mix, honestly."
        formLabel="Request a proposal" formHref="/contact?type=proposal"
      />
    </>
  );
}
