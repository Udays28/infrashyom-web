import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="dark-surface relative flex min-h-[80vh] items-center overflow-hidden bg-ink pt-24 text-white">
      <div className="grid-lines mask-radial absolute inset-0" aria-hidden />
      <div className="container-x relative text-center">
        <p className="font-mono text-sm text-lime">404</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-h1 font-semibold">This page took a different route.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-white/60">The page you are looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="outline-light">Contact us</Button>
        </div>
      </div>
    </section>
  );
}
