import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 pt-24 text-center">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 red-glow opacity-60" />
      <div className="relative select-none font-display text-[38vw] leading-none md:text-[18rem]" aria-hidden>
        <span className="relative">404</span>
        <span className="absolute inset-0 animate-glitch-1 text-blood">404</span>
        <span className="absolute inset-0 animate-glitch-2 text-volt/80">404</span>
      </div>
      <h1 className="relative mt-2 font-display text-4xl uppercase md:text-6xl">This page went out of style</h1>
      <p className="relative mt-4 max-w-md text-bone-muted">The page you&apos;re looking for doesn&apos;t exist or has moved. Our latest collection is still here though.</p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/shop" size="lg">
          Go shopping <ArrowRight className="h-4 w-4" />
        </ButtonLink>
        <ButtonLink href="/" size="lg" variant="outline">
          Back home
        </ButtonLink>
      </div>
    </section>
  );
}
