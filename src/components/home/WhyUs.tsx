import { BadgePercent, MessageCircle, Sparkles, Truck } from "lucide-react";
import { Counter } from "@/components/motion/Counter";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  { Icon: Sparkles, title: "Trending styles", text: "Fresh fashion, shoes, bags and beauty, picked for Jaffna." },
  { Icon: Truck, title: "Island-wide delivery", text: "We deliver to your door anywhere in Sri Lanka." },
  { Icon: BadgePercent, title: "Fair prices", text: "Expect more. Pay less. Great style without the big price tag." },
  { Icon: MessageCircle, title: "Enquire on WhatsApp", text: "Real people and quick replies to your questions." },
];

const stats = [
  { value: 10000, suffix: "+", label: "Happy customers" },
  { value: 500, suffix: "+", label: "Styles in store" },
  { value: 4.9, decimals: 1, suffix: "★", label: "Average rating" },
  { value: 25, suffix: "", label: "Districts delivered" },
];

export function WhyUs() {
  return (
    <section className="relative overflow-hidden py-24">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[50rem] -translate-x-1/2 red-glow opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Why Smart Store" title="Shopping made" accent="easy" align="center" />

        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ Icon, title, text }, i) => (
            <StaggerItem key={title}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-ink-800 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blood/60">
                <div aria-hidden className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blood/0 blur-2xl transition-colors duration-500 group-hover:bg-blood/40" />
                <span className="absolute right-6 top-5 font-display text-5xl text-white/5 transition-colors duration-500 group-hover:text-blood/30">
                  0{i + 1}
                </span>
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-blood/15 text-blood transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-blood group-hover:text-snow">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="relative mt-6 text-lg font-bold">{title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-bone-muted">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-16 grid grid-cols-2 gap-y-10 rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink p-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} className="font-display text-5xl text-white md:text-6xl" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-bone-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
