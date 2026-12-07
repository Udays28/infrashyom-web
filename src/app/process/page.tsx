import { Search, ClipboardList, PenTool, Code2, TestTube2, Rocket, LifeBuoy } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { DrawLine } from "@/components/motion/DrawLine";
import { processSteps } from "@/content/company";
import { pageMeta } from "@/lib/seo";

const stepIcons = [Search, ClipboardList, PenTool, Code2, TestTube2, Rocket, LifeBuoy];

export const metadata = pageMeta({
  title: "Our Process — How We Deliver Software",
  description:
    "From understanding your business to deployment and long-term support: the seven-stage process Infrashyom follows to deliver reliable software and websites.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title={<>A clear path from <span className="accent text-lime">idea to impact</span></>}
        intro="No black boxes. You see working software early, give feedback often, and always know what happens next."
        crumbs={[{ label: "Process", href: "/process" }]}
      />
      <section className="bg-paper py-20 sm:py-28">
        <div className="container-x">
          <ol className="relative">
            <DrawLine className="bottom-6 left-[27px] top-6 md:left-1/2" />
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.n} className="relative grid gap-6 pb-14 last:pb-0 md:grid-cols-2 md:gap-20">
                <span className="absolute left-0 top-0 z-10 grid size-14 place-items-center rounded-full bg-ink font-mono text-sm text-lime ring-8 ring-paper md:left-1/2 md:-translate-x-1/2">
                  {s.n}
                </span>
                <div className={i % 2 ? "pl-20 md:order-2 md:pl-12" : "pl-20 md:pl-0 md:pr-12 md:text-right"}>
                  {(() => {
                    const StepIcon = stepIcons[i % stepIcons.length];
                    return (
                      <span className={`mb-4 inline-grid size-12 place-items-center rounded-xl bg-lime text-ink ${i % 2 ? "" : "md:ml-auto md:grid"}`}>
                        <StepIcon className="size-5" aria-hidden />
                      </span>
                    );
                  })()}
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink/60">{s.body}</p>
                </div>
                <div className={i % 2 ? "pl-20 md:order-1 md:pl-0 md:pr-12" : "pl-20 md:pl-12"}>
                  <ul className={`flex flex-wrap gap-2 ${i % 2 ? "md:justify-end" : ""}`}>
                    {s.outputs.map((o) => (
                      <li key={o} className="rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-[14px] text-ink/70">{o}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Ready for step one?" body="It starts with a conversation about your business — no commitment, no jargon." primary={{ label: "Book a consultation", href: "/contact?type=consultation" }} secondary={{ label: "Request a proposal", href: "/contact?type=proposal" }} />
    </>
  );
}
