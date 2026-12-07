import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProcessChecklist } from "@/components/sections/ProcessChecklist";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Process: How We Deliver Software",
  description:
    "From understanding your business to deployment and long-term support: the seven-stage process Infrashyom follows to deliver reliable software and websites.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title={<>Seven steps. <span className="accent">No black boxes.</span></>}
        intro="Here's exactly what happens, what we hand you at each step, and what we need from you. Scroll, and watch it tick off."
        crumbs={[{ label: "Process", href: "/process" }]}
      />
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x">
          <ProcessChecklist />
        </div>
      </section>
      <CtaBand title="Ready for step one?" body="It starts with a conversation about your business. No commitment, no jargon." formLabel="Book a consultation" formHref="/contact?type=consultation" />
    </>
  );
}
