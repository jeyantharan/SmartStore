import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { unsplash } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Countdown } from "./Countdown";

export function SaleBanner() {
  return (
    <section className="px-3 py-12 md:px-6">
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-blood lg:grid-cols-[1.2fr_1fr]">
        <div aria-hidden className="bg-stripes absolute inset-0 opacity-60" />
        <div aria-hidden className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blood-glow opacity-40 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-7 p-8 md:p-14">
          <Reveal>
            <span className="inline-flex rounded-full bg-ink px-4 py-1.5 text-xs font-bold uppercase tracking-[0.3em] text-white">
              End of season
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display uppercase text-white">
              <span className="block text-[22vw] leading-[0.9] md:text-[9rem]">Mega sale</span>
              <span className="mt-2 block text-4xl md:text-6xl">
                Up to <span className="text-volt">50%</span> off
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <Countdown endsAt={siteConfig.saleEndsAt} />
          </Reveal>
          <Reveal delay={0.3}>
            <ButtonLink href="/shop?tag=sale" variant="light" size="lg">
              Shop the sale <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="relative min-h-[420px]">
          <Reveal className="absolute inset-0" y={80}>
            <Image src={unsplash("1595777457583-95e059d581b8", 1000)} alt="Model wearing the Scarlet Wrap Dress" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover lg:[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-blood/60 to-transparent lg:bg-gradient-to-r" />
          </Reveal>
          <div className="absolute bottom-6 right-6 grid h-28 w-28 place-items-center rounded-full bg-ink text-center font-display text-white shadow-2xl">
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow" aria-hidden>
              <defs>
                <path id="sale-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-white text-[10px] font-bold uppercase tracking-[0.25em]">
                <textPath href="#sale-circle">Limited time • Limited stock • </textPath>
              </text>
            </svg>
            <span className="text-3xl leading-none">
              -50<span className="text-blood">%</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
