import { Marquee } from "@/components/motion/Marquee";

const words = [
  "Expect more. Pay less.",
  "New arrivals",
  "Free delivery over Rs. 15,000",
  "Cash on delivery",
  "Island-wide shipping",
  "Easy exchanges",
  "Order on WhatsApp",
];

function Items({ dark }: { dark?: boolean }) {
  return (
    <>
      {words.map((w) => (
        <span key={w} className="flex items-center gap-8 px-4">
          <span className={`font-display text-3xl uppercase tracking-wide md:text-4xl ${dark ? "text-outline" : ""}`}>{w}</span>
          <span className={dark ? "text-blood" : "text-volt"} aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </>
  );
}

/** Two crossing tickers: red (forward) and black (reverse). */
export function TickerBands() {
  return (
    <section aria-label="Store highlights" className="relative overflow-hidden py-16">
      <div className="-rotate-2 scale-105 bg-ink-800 py-4">
        <Marquee duration={45} reverse>
          <Items dark />
        </Marquee>
      </div>
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-2 scale-105 bg-blood py-4 text-white shadow-[0_20px_60px_-20px_rgba(225,6,0,.8)]">
        <Marquee duration={35} pauseOnHover>
          <Items />
        </Marquee>
      </div>
    </section>
  );
}
