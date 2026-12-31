import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ContactForm } from "@/components/shop/ContactForm";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit Smart Store in Jaffna or message us on WhatsApp.",
};

const tel = siteConfig.phone.replace(/\s/g, "");

const cards = [
  { Icon: WhatsAppIcon, title: "WhatsApp", value: siteConfig.whatsappDisplay, href: `https://wa.me/${siteConfig.whatsapp}`, external: true },
  { Icon: Phone, title: "Call us", value: siteConfig.phone, href: `tel:${tel}` },
  { Icon: Mail, title: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { Icon: MapPin, title: "Visit", value: `${siteConfig.address.line1}, ${siteConfig.address.city}`, href: "#map" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Say hello" title="Get in" accent="touch">
        <p className="mt-6 max-w-lg text-bone-muted">Questions about sizes, stock or delivery? We usually reply on WhatsApp within minutes.</p>
      </PageHeader>

      <div className="mx-auto max-w-7xl space-y-16 px-6">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ Icon, title, value, href, external }) => (
            <StaggerItem key={title}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex h-full flex-col gap-5 rounded-3xl border border-white/10 bg-ink-800 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blood hover:bg-blood hover:text-snow"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blood/15 text-blood transition-colors group-hover:bg-snow group-hover:text-blood">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.25em] text-bone-muted group-hover:text-snow/80">{title}</span>
                  <span className="mt-1 block break-words font-semibold">{value}</span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="space-y-8 rounded-[2rem] border border-white/10 bg-ink-800 p-8">
            <div>
              <h2 className="font-display text-4xl uppercase">Send a message</h2>
              <p className="mt-2 text-sm text-bone-muted">This opens WhatsApp with your message ready to send.</p>
            </div>
            <ContactForm />
            <div className="border-t border-white/10 pt-6">
              <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-blood">
                <Clock className="h-4 w-4" /> Opening hours
              </h3>
              <ul className="space-y-1 text-sm">
                {siteConfig.hours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span className="text-bone-muted">{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15} id="map" className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10">
            <iframe
              title="Smart Store location map"
              src={siteConfig.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full [filter:grayscale(1)_invert(0.92)_contrast(1.1)] [html.light_&]:[filter:grayscale(1)_contrast(1.05)]"
            />
            <div className="pointer-events-none absolute inset-0 bg-blood/10 mix-blend-multiply" />
          </Reveal>
        </div>
      </div>
    </>
  );
}
