import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { unsplash } from "@/lib/utils";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { FacebookIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ButtonAnchor } from "@/components/ui/Button";
import { SplitText } from "@/components/motion/SplitText";

const rowA = ["1490481651871-ab68de25d43d", "1529139574466-a303027c1d8b", "1542291026-7eec264c27ff", "1469334031218-e382a71b716b", "1548036328-c9fa89d128fa", "1503342217505-b0a15ec3261c"];
const rowB = ["1523381210434-271e8be1f52b", "1496747611176-843222e1e57c", "1586495777744-4413f21062fa", "1617137968427-85924c800a22", "1572635196237-14b3f281503f", "1434389677669-e08b4cac3105"];

function Row({ ids, reverse }: { ids: string[]; reverse?: boolean }) {
  return (
    <Marquee duration={50} reverse={reverse} pauseOnHover>
      {ids.map((id) => (
        <a
          key={id}
          href={siteConfig.socials.facebook}
          target="_blank"
          rel="noreferrer"
          aria-label="See more on our Facebook page"
          className="group relative mx-2 block h-56 w-44 shrink-0 overflow-hidden rounded-2xl md:h-72 md:w-56"
        >
          <Image src={unsplash(id, 500)} alt="" fill sizes="224px" className="object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" />
          <span className="absolute inset-0 grid place-items-center bg-blood/0 transition-colors duration-500 group-hover:bg-blood/50">
            <FacebookIcon className="h-8 w-8 scale-50 text-white opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100" />
          </span>
        </a>
      ))}
    </Marquee>
  );
}

export function Community() {
  const joinUrl = getWhatsAppUrl(`Hi ${siteConfig.name}! Please send me updates on new arrivals and offers.`);
  return (
    <section className="overflow-hidden py-24">
      <div className="mx-auto mb-14 flex max-w-7xl flex-col items-center gap-4 px-6 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-blood">#SmartStoreJaffna</span>
        <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">
          <SplitText text="Styled by" className="block" />
          <SplitText text="our community" className="block text-blood" delay={0.15} />
        </h2>
      </div>

      <div className="space-y-4">
        <Row ids={rowA} />
        <Row ids={rowB} reverse />
      </div>

      <Reveal className="mx-auto mt-20 max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-800 p-10 text-center md:p-14">
          <div aria-hidden className="absolute -bottom-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 red-glow opacity-60" />
          <h3 className="relative font-display text-4xl uppercase md:text-6xl">
            Get new drops <span className="text-blood">first</span>
          </h3>
          <p className="relative mx-auto mt-4 max-w-lg text-bone-muted">
            Join our WhatsApp list for new arrivals, restocks and members-only offers. No spam, unsubscribe anytime.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <ButtonAnchor href={joinUrl} target="_blank" rel="noreferrer" size="lg">
              <WhatsAppIcon className="h-5 w-5" /> Join on WhatsApp
            </ButtonAnchor>
            <ButtonAnchor href={siteConfig.socials.facebook} target="_blank" rel="noreferrer" size="lg" variant="outline">
              <FacebookIcon className="h-4 w-4" /> Follow on Facebook
            </ButtonAnchor>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
