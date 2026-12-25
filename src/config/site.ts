/**
 * Store details in one place. Everything here is a PLACEHOLDER.
 * Replace with Smart Store's real phone, WhatsApp, address and links.
 */
export const siteConfig = {
  name: "Smart Store",
  shortName: "SMART STORE",
  tagline: "Expect more. Pay less.",
  description:
    "Smart Store, Jaffna: trending fashion for men and women, shoes, bags, beauty and accessories. Cash on delivery and island-wide shipping.",
  url: "https://smartstore.lk", // placeholder domain

  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  whatsapp: "94770000000",
  phone: "+94 77 000 0000",
  email: "hello@smartstore.lk",
  address: {
    line1: "Hospital Road",
    city: "Jaffna",
    country: "Sri Lanka",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=Jaffna%2C%20Sri%20Lanka&output=embed",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 9:00 PM" },
    { days: "Sunday", time: "10:00 AM – 6:00 PM" },
  ],
  socials: {
    facebook: "https://www.facebook.com/p/Smart-Store-100092282472974/",
    instagram: "#",
    tiktok: "#",
  },

  currency: "LKR",
  delivery: {
    localCity: "Jaffna",
    localFee: 300,
    islandFee: 450,
    freeOver: 15000,
  },

  // End of the current sale, used by the countdown on the home page.
  saleEndsAt: "2027-01-31T23:59:59+05:30",
} as const;

export const cities = [
  "Jaffna",
  "Kilinochchi",
  "Mullaitivu",
  "Vavuniya",
  "Mannar",
  "Trincomalee",
  "Batticaloa",
  "Colombo",
  "Kandy",
  "Galle",
  "Other",
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=men", label: "Men" },
  { href: "/shop?category=women", label: "Women" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
