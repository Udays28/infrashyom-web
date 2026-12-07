import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-white pt-24">
      <div aria-hidden className="dots absolute right-10 top-28 size-40 text-ink/15" />
      <div className="container-x relative text-center">
        <p className="inline-flex -rotate-3 rounded-full border-[1.5px] border-ink bg-lime px-4 py-1.5 text-[14px] font-bold">404</p>
        <h1 className="mx-auto mt-6 max-w-2xl text-[clamp(2.4rem,6vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
          Arre, yeh page <span className="hl">nahi mila.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-ink/60">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" variant="dark">
            Back to home
          </Button>
          <Button href="/contact" variant="outline-dark">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
