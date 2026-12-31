/**
 * Store details in one place. Phone, WhatsApp and address are real.
 * Still placeholders: email, domain and opening hours. There is no TikTok yet (leave it empty to hide the icon).
 */
export const siteConfig = {
  name: "Smart Store",
  shortName: "SMART STORE",
  tagline: "Expect more. Pay less.",
  description:
    "Smart Store, Jaffna: trending fashion for men and women, shoes, bags, beauty and accessories. Enquire on WhatsApp, with island-wide delivery.",
  url: "https://smartstore.lk", // placeholder domain

  // WhatsApp number that receives every enquiry: international format, digits only (no +, spaces or dashes).
  whatsapp: "94769266970",
  whatsappDisplay: "+94 76 926 6970",
  // Phone number for calls.
  phone: "+94 76 926 6970",
  email: "hello@smartstore.lk",
  address: {
    line1: "Nelliyadi",
    city: "Jaffna",
    country: "Sri Lanka",
  },
  mapEmbedUrl: "https://www.google.com/maps?q=Nelliyadi%2C%20Jaffna%2C%20Sri%20Lanka&output=embed",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 9:00 PM" },
    { days: "Sunday", time: "10:00 AM – 6:00 PM" },
  ],
  socials: {
    facebook: "https://www.facebook.com/share/1KYvH4bYvZ/",
    instagram: "https://www.instagram.com/smartstore__online_shop/",
    tiktok: "",
  },

  currency: "LKR",
  delivery: {
    localCity: "Jaffna",
    localFee: 300,
    islandFee: 450,
    // Not offered at the moment: no free-delivery threshold. Only FreeDeliveryBar (unused) reads this.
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
