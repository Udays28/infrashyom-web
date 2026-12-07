import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function CtaBand({
  title = "Have a process that deserves better software?",
  body = "Tell us how your business runs today. We'll come back with a clear, honest view of what to build — and what not to.",
  primary = { label: "Let's discuss your project", href: "/contact" },
  secondary = { label: "Book a consultation", href: "/contact?type=consultation" },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="dark-surface relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-white sm:px-14 sm:py-20">
            <div className="grid-lines mask-radial absolute inset-0 opacity-70" aria-hidden />
            <div className="absolute -right-24 -top-24 size-80 bg-radial from-lime/20 to-transparent to-70%" aria-hidden />
            <div className="relative grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-h2 font-semibold text-balance">{title}</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/60">{body}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                <Button href={primary.href}>{primary.label}</Button>
                <Button href={secondary.href} variant="outline-light">
                  {secondary.label}
                </Button>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-1 text-sm text-white/50 underline-offset-4 hover:text-lime hover:underline">
                  or message us on WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
