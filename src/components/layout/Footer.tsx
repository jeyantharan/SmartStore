import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { Reveal } from "@/components/motion/Reveal";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Logo } from "@/components/ui/Logo";

const socials = [
  { href: siteConfig.socials.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: siteConfig.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: siteConfig.socials.tiktok, label: "TikTok", Icon: TikTokIcon },
  { href: `https://wa.me/${siteConfig.whatsapp}`, label: "WhatsApp", Icon: WhatsAppIcon },
].filter((s) => s.href); // an empty link (e.g. no TikTok yet) hides that icon

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/10 bg-ink-800">
      <div className="pointer-events-none absolute -bottom-60 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 red-glow opacity-40" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-4">
        <Reveal className="space-y-5">
          <Logo tagline size="lg" />
          <p className="max-w-xs text-sm leading-relaxed text-bone-muted">{siteConfig.description}</p>
          <div className="flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-all duration-300 hover:-translate-y-1 hover:border-blood hover:bg-blood hover:text-snow"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blood">Shop</h3>
          <ul className="space-y-3 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop?category=${c.slug}`} className="text-bone-muted transition-colors hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blood">Help</h3>
          <ul className="space-y-3 text-sm">
            {[
              ["/about", "About us"],
              ["/contact", "Contact"],
              ["/cart", "Your bag"],
              ["/wishlist", "Wishlist"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-bone-muted transition-colors hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.3}>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-blood">Visit us</h3>
          <ul className="space-y-4 text-sm text-bone-muted">
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-blood" />
              {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.country}
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 shrink-0 text-blood" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0 text-blood" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="h-4 w-4 shrink-0 text-blood" />
              <span>
                {siteConfig.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </Reveal>
      </div>

      <div className="relative select-none overflow-hidden px-4">
        <p
          aria-hidden
          className="text-outline whitespace-nowrap text-center font-brand text-[14vw] font-bold leading-[0.95] opacity-25 transition-opacity duration-700 hover:opacity-60"
        >
          Smart Store
        </p>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-bone-muted sm:flex-row">
          <p>© {siteConfig.name}, Jaffna. All rights reserved.</p>
          <p>
            Enquire on WhatsApp · <span className="text-highlight">Island-wide shipping</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
