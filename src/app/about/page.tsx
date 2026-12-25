import { ArrowRight, Gem, HeartHandshake, Sparkles, Zap } from "lucide-react";
import type { Metadata } from "next";
import { unsplash } from "@/lib/utils";
import { Counter } from "@/components/motion/Counter";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About us",
  description: "Smart Store is Jaffna's go-to destination for trending fashion and lifestyle products, with cash on delivery island-wide.",
};

const values = [
  { Icon: Sparkles, title: "Always trending", text: "Fresh drops every week, picked from the styles people actually wear." },
  { Icon: Gem, title: "Quality checked", text: "Every item is inspected before it leaves our store in Jaffna." },
  { Icon: Zap, title: "Fast & simple", text: "Order on WhatsApp in minutes. Same-day delivery in Jaffna town." },
  { Icon: HeartHandshake, title: "Local & personal", text: "A Jaffna business that knows its customers by name." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title="Made in" accent="Jaffna" />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2">
        <div className="relative h-[560px]">
          <ParallaxImage src={unsplash("1441986300917-64674bd600d8", 1200)} alt="Inside the Smart Store shop" className="absolute left-0 top-0 h-[78%] w-[78%] rounded-[2rem]" sizes="(min-width:1024px) 40vw, 80vw" />
          <ParallaxImage src={unsplash("1523381210434-271e8be1f52b", 800)} alt="Clothing rail" className="absolute bottom-0 right-0 h-[48%] w-[46%] rounded-[2rem] ring-8 ring-ink" sizes="(min-width:1024px) 22vw, 45vw" amount={25} />
          <div className="absolute bottom-10 left-6 rounded-2xl bg-blood px-6 py-4 shadow-2xl">
            <p className="font-display text-4xl leading-none">
              <Counter value={10000} suffix="+" />
            </p>
            <p className="text-xs font-bold uppercase tracking-widest text-white/80">Happy customers</p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-6xl">
            <SplitText text="Fashion that fits" className="block" />
            <SplitText text="your life" className="block text-blood" delay={0.15} />
          </h2>
          <Reveal className="space-y-4 leading-relaxed text-bone-muted">
            <p>
              Smart Store started with a simple idea: people in Jaffna deserve the same trending styles as anywhere else, at fair prices, without the hassle.
            </p>
            <p>
              Today we bring together clothing for men and women, sneakers, bags, beauty and accessories, all in one place. Browse online, order on WhatsApp, and pay when it arrives at your door.
            </p>
            <p className="text-white">Bold style, honest prices, real people. That&apos;s Smart Store.</p>
          </Reveal>
          <Reveal delay={0.2}>
            <ButtonLink href="/shop" size="lg">
              Shop the collection <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionHeading eyebrow="What we stand for" title="Our" accent="values" align="center" />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ Icon, title, text }) => (
            <StaggerItem key={title}>
              <div className="group h-full rounded-3xl border border-white/10 bg-ink-800 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blood/60">
                <Icon className="h-8 w-8 text-blood transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12" />
                <h3 className="mt-6 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone-muted">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
