import { unsplash } from "@/lib/utils";
import type { CategorySlug } from "./categories";

export type ProductTag = "new" | "bestseller" | "sale" | "featured";
export type ProductColor = { name: string; hex: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  salePrice?: number;
  images: string[];
  sizes: string[];
  colors: ProductColor[];
  tags: ProductTag[];
  rating: number;
  reviews: number;
  description: string;
  details: string[];
  /** Lower = newer. Used for "Newest" sorting. */
  order: number;
};

const C = {
  black: { name: "Black", hex: "#111111" },
  white: { name: "White", hex: "#f2f2f2" },
  red: { name: "Red", hex: "#d10a0a" },
  navy: { name: "Navy", hex: "#1c2541" },
  beige: { name: "Beige", hex: "#d6c3a5" },
  olive: { name: "Olive", hex: "#5b6236" },
  grey: { name: "Grey", hex: "#7d7d7d" },
  blue: { name: "Denim", hex: "#3d5a80" },
  brown: { name: "Brown", hex: "#6b4226" },
  gold: { name: "Gold", hex: "#c9a227" },
  pink: { name: "Rose", hex: "#d98c9a" },
  silver: { name: "Silver", hex: "#c0c0c0" },
} satisfies Record<string, ProductColor>;

const APPAREL = ["XS", "S", "M", "L", "XL"];
const MENS = ["S", "M", "L", "XL", "XXL"];
const SHOES = ["38", "39", "40", "41", "42", "43", "44"];
const ONE = ["One Size"];

const img = (a: string, b: string) => [unsplash(a), unsplash(b)];

/**
 * Sample catalogue. The shop shows these only while no database is configured
 * (MONGODB_URI unset). The admin can also import them into MongoDB in one click.
 */
export const sampleProducts: Product[] = [
  // ───────── Men ─────────
  {
    id: "p01",
    slug: "essential-crew-tee",
    name: "Essential Crew Tee",
    category: "men",
    price: 2490,
    images: img("1521572163474-6864f9cf17ab", "1583743814966-8936f5b7be1a"),
    sizes: MENS,
    colors: [C.white, C.black, C.red],
    tags: ["bestseller", "featured"],
    rating: 4.8,
    reviews: 214,
    description:
      "The everyday tee done right. Heavyweight combed cotton, a relaxed fit and a collar that keeps its shape wash after wash.",
    details: ["100% combed cotton, 220 GSM", "Relaxed fit", "Ribbed crew neck", "Machine wash cold"],
    order: 12,
  },
  {
    id: "p02",
    slug: "midnight-leather-jacket",
    name: "Midnight Leather Jacket",
    category: "men",
    price: 18900,
    salePrice: 14900,
    images: img("1551028719-00167b16eac5", "1591047139829-d91aecb6caea"),
    sizes: MENS,
    colors: [C.black, C.brown],
    tags: ["sale", "featured"],
    rating: 4.9,
    reviews: 87,
    description:
      "A biker-inspired jacket in soft vegan leather with asymmetric zip, quilted shoulders and a satin lining. Built to be lived in.",
    details: ["Premium vegan leather", "Satin lining", "YKK metal zips", "Wipe clean"],
    order: 6,
  },
  {
    id: "p03",
    slug: "urban-pullover-hoodie",
    name: "Urban Pullover Hoodie",
    category: "men",
    price: 5490,
    images: img("1556821840-3a63f95609a7", "1525507119028-ed4c629a60a3"),
    sizes: MENS,
    colors: [C.black, C.grey, C.red],
    tags: ["new", "bestseller"],
    rating: 4.7,
    reviews: 156,
    description:
      "Brushed fleece inside, clean finish outside. A boxy fit hoodie with a double-layer hood and kangaroo pocket.",
    details: ["80% cotton, 20% polyester fleece", "Boxy fit", "Double-layer hood", "Machine wash"],
    order: 2,
  },
  {
    id: "p04",
    slug: "slim-fit-indigo-denim",
    name: "Slim Fit Indigo Denim",
    category: "men",
    price: 6990,
    salePrice: 5490,
    images: img("1542272604-787c3835535d", "1541099649105-f69ad21f3246"),
    sizes: ["28", "30", "32", "34", "36"],
    colors: [C.blue, C.black],
    tags: ["sale"],
    rating: 4.6,
    reviews: 132,
    description:
      "Stretch denim with a modern slim leg. Comfortable enough for all-day wear, sharp enough for a night out.",
    details: ["98% cotton, 2% elastane", "Slim tapered leg", "5-pocket styling", "Wash inside out"],
    order: 14,
  },
  {
    id: "p05",
    slug: "oxford-linen-shirt",
    name: "Oxford Linen Shirt",
    category: "men",
    price: 4990,
    images: img("1602810318383-e386cc2a3ccf", "1596755094514-f87e34085b2c"),
    sizes: MENS,
    colors: [C.white, C.beige, C.navy],
    tags: ["new"],
    rating: 4.5,
    reviews: 64,
    description:
      "Breathable linen blend made for Jaffna heat. Button-down collar and a relaxed silhouette that works tucked or loose.",
    details: ["55% linen, 45% cotton", "Regular fit", "Button-down collar", "Gentle wash"],
    order: 3,
  },
  {
    id: "p06",
    slug: "graphic-street-tee",
    name: "Graphic Street Tee",
    category: "men",
    price: 2990,
    salePrice: 2290,
    images: img("1576566588028-4147f3842f27", "1503342217505-b0a15ec3261c"),
    sizes: MENS,
    colors: [C.black, C.white],
    tags: ["sale", "bestseller"],
    rating: 4.6,
    reviews: 98,
    description: "Oversized fit with a bold back print. Your new go-to for weekend fits.",
    details: ["100% cotton", "Oversized fit", "Screen-printed graphic", "Machine wash cold"],
    order: 16,
  },
  {
    id: "p07",
    slug: "classic-stretch-chinos",
    name: "Classic Stretch Chinos",
    category: "men",
    price: 5290,
    images: img("1473966968600-fa801b869a1a", "1617137968427-85924c800a22"),
    sizes: ["28", "30", "32", "34", "36"],
    colors: [C.beige, C.olive, C.navy],
    tags: [],
    rating: 4.4,
    reviews: 51,
    description: "Smart-casual chinos with a touch of stretch. From office to dinner without changing.",
    details: ["97% cotton, 3% elastane", "Slim straight fit", "Side & back pockets", "Machine wash"],
    order: 18,
  },

  // ───────── Women ─────────
  {
    id: "p08",
    slug: "scarlet-wrap-dress",
    name: "Scarlet Wrap Dress",
    category: "women",
    price: 7990,
    images: img("1595777457583-95e059d581b8", "1572804013309-59a88b7e92f1"),
    sizes: APPAREL,
    colors: [C.red, C.black],
    tags: ["new", "featured", "bestseller"],
    rating: 4.9,
    reviews: 178,
    description:
      "Our signature red. A flowing wrap dress with flutter sleeves and a tie waist that flatters every shape.",
    details: ["100% viscose crepe", "Wrap front with tie waist", "Midi length", "Hand wash recommended"],
    order: 1,
  },
  {
    id: "p09",
    slug: "floral-midi-dress",
    name: "Floral Midi Dress",
    category: "women",
    price: 6490,
    salePrice: 4990,
    images: img("1594633312681-425c7b97ccd1", "1539008835657-9e8e9680c956"),
    sizes: APPAREL,
    colors: [C.pink, C.white],
    tags: ["sale"],
    rating: 4.7,
    reviews: 92,
    description: "Light, breezy and made for sunny days. A smocked bodice with a tiered midi skirt.",
    details: ["100% cotton voile", "Smocked bodice", "Tiered skirt", "Machine wash gentle"],
    order: 9,
  },
  {
    id: "p10",
    slug: "evening-satin-slip-dress",
    name: "Evening Satin Slip Dress",
    category: "women",
    price: 9490,
    images: img("1539008835657-9e8e9680c956", "1496747611176-843222e1e57c"),
    sizes: APPAREL,
    colors: [C.black, C.red, C.gold],
    tags: ["featured"],
    rating: 4.8,
    reviews: 61,
    description: "Liquid satin that catches the light. Adjustable straps and a bias cut for a fluid drape.",
    details: ["Satin-finish polyester", "Bias cut", "Adjustable straps", "Dry clean"],
    order: 7,
  },
  {
    id: "p11",
    slug: "statement-power-blazer",
    name: "Statement Power Blazer",
    category: "women",
    price: 11900,
    salePrice: 8900,
    images: img("1509631179647-0177331693ae", "1469334031218-e382a71b716b"),
    sizes: APPAREL,
    colors: [C.black, C.beige],
    tags: ["sale", "featured"],
    rating: 4.8,
    reviews: 45,
    description: "Sharp shoulders, nipped waist. The blazer that makes every outfit look intentional.",
    details: ["Poly-viscose blend", "Single button", "Padded shoulders", "Dry clean"],
    order: 10,
  },
  {
    id: "p12",
    slug: "casual-linen-co-ord-set",
    name: "Casual Linen Co-ord Set",
    category: "women",
    price: 8490,
    images: img("1434389677669-e08b4cac3105", "1529139574466-a303027c1d8b"),
    sizes: APPAREL,
    colors: [C.beige, C.white, C.olive],
    tags: ["new"],
    rating: 4.6,
    reviews: 38,
    description: "Relaxed shirt and wide-leg trousers in breathable linen. Wear together or style apart.",
    details: ["100% linen", "Relaxed shirt + wide-leg trouser", "Elastic waist", "Gentle wash"],
    order: 4,
  },

  // ───────── Shoes ─────────
  {
    id: "p13",
    slug: "velocity-red-runners",
    name: "Velocity Red Runners",
    category: "shoes",
    price: 12900,
    salePrice: 9900,
    images: img("1542291026-7eec264c27ff", "1595950653106-6c9ebd614d3a"),
    sizes: SHOES,
    colors: [C.red, C.white],
    tags: ["sale", "bestseller", "featured"],
    rating: 4.9,
    reviews: 241,
    description: "Lightweight runners with a responsive foam sole. Bold red, built for speed and style.",
    details: ["Breathable mesh upper", "Responsive foam midsole", "Rubber outsole", "Spot clean"],
    order: 5,
  },
  {
    id: "p14",
    slug: "street-classic-sneakers",
    name: "Street Classic Sneakers",
    category: "shoes",
    price: 8990,
    images: img("1549298916-b41d501d3772", "1560769629-975ec94e6a86"),
    sizes: SHOES,
    colors: [C.white, C.black],
    tags: ["bestseller"],
    rating: 4.7,
    reviews: 167,
    description: "A clean low-top that goes with everything. Padded collar and cushioned insole.",
    details: ["Synthetic leather upper", "Cushioned insole", "Vulcanised sole", "Wipe clean"],
    order: 13,
  },
  {
    id: "p15",
    slug: "everyday-canvas-low",
    name: "Everyday Canvas Low",
    category: "shoes",
    price: 4990,
    images: img("1491553895911-0055eca6402d", "1560769629-975ec94e6a86"),
    sizes: SHOES,
    colors: [C.black, C.white, C.red],
    tags: ["new"],
    rating: 4.5,
    reviews: 73,
    description: "Classic canvas sneakers for daily wear. Light, flexible and easy to style.",
    details: ["Cotton canvas upper", "Rubber toe cap", "Flat laces", "Hand wash"],
    order: 8,
  },

  // ───────── Bags ─────────
  {
    id: "p16",
    slug: "noir-leather-handbag",
    name: "Noir Leather Handbag",
    category: "bags",
    price: 13900,
    images: img("1548036328-c9fa89d128fa", "1584917865442-de89df76afd3"),
    sizes: ONE,
    colors: [C.black, C.brown],
    tags: ["featured", "bestseller"],
    rating: 4.8,
    reviews: 104,
    description: "Structured, roomy and elegant. Gold-tone hardware with an interior zip pocket.",
    details: ["Faux leather", "Gold-tone hardware", "Detachable strap", "32 × 24 × 12 cm"],
    order: 11,
  },
  {
    id: "p17",
    slug: "mini-crossbody-bag",
    name: "Mini Crossbody Bag",
    category: "bags",
    price: 5990,
    salePrice: 4490,
    images: img("1590874103328-eac38a683ce7", "1584917865442-de89df76afd3"),
    sizes: ONE,
    colors: [C.red, C.black, C.beige],
    tags: ["sale", "new"],
    rating: 4.6,
    reviews: 58,
    description: "Just the essentials. A compact crossbody with an adjustable chain strap.",
    details: ["Faux leather", "Chain strap", "Magnetic closure", "20 × 14 × 6 cm"],
    order: 15,
  },
  {
    id: "p18",
    slug: "commuter-backpack",
    name: "Commuter Backpack",
    category: "bags",
    price: 7490,
    images: img("1553062407-98eeb64c6a62", "1590874103328-eac38a683ce7"),
    sizes: ONE,
    colors: [C.black, C.grey],
    tags: [],
    rating: 4.7,
    reviews: 89,
    description: "Water-resistant backpack with padded 15\" laptop sleeve and hidden back pocket.",
    details: ["Water-resistant polyester", "15\" laptop sleeve", "USB charging port", "22 L"],
    order: 20,
  },

  // ───────── Beauty ─────────
  {
    id: "p19",
    slug: "velvet-matte-lipstick",
    name: "Velvet Matte Lipstick",
    category: "beauty",
    price: 1990,
    images: img("1586495777744-4413f21062fa", "1512496015851-a90fb38ba796"),
    sizes: ONE,
    colors: [C.red, C.pink, C.brown],
    tags: ["bestseller", "new"],
    rating: 4.8,
    reviews: 302,
    description: "Long-wear matte colour that doesn't dry your lips. Rich pigment in one swipe.",
    details: ["12-hour wear", "Vitamin E enriched", "Cruelty-free", "3.5 g"],
    order: 17,
  },
  {
    id: "p20",
    slug: "glow-makeup-essentials-kit",
    name: "Glow Makeup Essentials Kit",
    category: "beauty",
    price: 6990,
    salePrice: 5490,
    images: img("1596462502278-27bfdc403348", "1522335789203-aabd1fc54bc9"),
    sizes: ONE,
    colors: [C.pink],
    tags: ["sale"],
    rating: 4.7,
    reviews: 77,
    description: "Everything for a fresh glow: primer, highlighter, blush and a mini brush set.",
    details: ["5-piece kit", "Suitable for all skin types", "Cruelty-free", "Gift box included"],
    order: 19,
  },
  {
    id: "p21",
    slug: "oud-noir-perfume",
    name: "Oud Noir Eau de Parfum",
    category: "beauty",
    price: 9990,
    images: img("1541643600914-78b084683601", "1588405748880-12d1d2a59f75"),
    sizes: ["50 ml", "100 ml"],
    colors: [C.black],
    tags: ["featured"],
    rating: 4.9,
    reviews: 66,
    description: "Smoky oud, warm amber and a hint of rose. A bold signature scent that lasts all day.",
    details: ["Eau de Parfum", "Top: saffron · Heart: rose · Base: oud, amber", "Long-lasting", "Made in UAE"],
    order: 21,
  },
  {
    id: "p22",
    slug: "rose-bloom-eau-de-parfum",
    name: "Rose Bloom Eau de Parfum",
    category: "beauty",
    price: 8490,
    salePrice: 6990,
    images: img("1611312449408-fcece27cdbb7", "1588405748880-12d1d2a59f75"),
    sizes: ["50 ml", "100 ml"],
    colors: [C.pink],
    tags: ["sale"],
    rating: 4.7,
    reviews: 49,
    description: "Fresh peony and rose over soft musk. Light enough for daytime, memorable at night.",
    details: ["Eau de Parfum", "Floral musky", "Long-lasting", "Gift-ready box"],
    order: 22,
  },

  // ───────── Accessories ─────────
  {
    id: "p23",
    slug: "chrono-steel-watch",
    name: "Chrono Steel Watch",
    category: "accessories",
    price: 15900,
    salePrice: 12900,
    images: img("1523275335684-37898b6baf30", "1524592094714-0f0654e20314"),
    sizes: ONE,
    colors: [C.silver, C.black, C.gold],
    tags: ["sale", "featured", "bestseller"],
    rating: 4.8,
    reviews: 121,
    description: "Stainless steel chronograph with sapphire-coated glass and 50 m water resistance.",
    details: ["Stainless steel case", "Japanese quartz movement", "50 m water resistant", "1 year warranty"],
    order: 23,
  },
  {
    id: "p24",
    slug: "aviator-sunglasses",
    name: "Aviator Sunglasses",
    category: "accessories",
    price: 3990,
    images: img("1572635196237-14b3f281503f", "1511499767150-a48a237f0083"),
    sizes: ONE,
    colors: [C.gold, C.black],
    tags: ["new"],
    rating: 4.6,
    reviews: 84,
    description: "Timeless aviators with polarised UV400 lenses and a lightweight metal frame.",
    details: ["Polarised UV400 lenses", "Metal frame", "Case & cloth included", "Unisex"],
    order: 24,
  },
  {
    id: "p25",
    slug: "gold-layered-necklace",
    name: "Gold Layered Necklace",
    category: "accessories",
    price: 3490,
    images: img("1535632066927-ab7c9ab60908", "1515562141207-7a88fb7ce338"),
    sizes: ONE,
    colors: [C.gold, C.silver],
    tags: ["bestseller"],
    rating: 4.7,
    reviews: 95,
    description: "Three delicate chains in one. Tarnish-resistant plating with an adjustable clasp.",
    details: ["18K gold-plated brass", "Tarnish resistant", "Adjustable 40–50 cm", "Hypoallergenic"],
    order: 25,
  },
  {
    id: "p26",
    slug: "street-snapback-cap",
    name: "Street Snapback Cap",
    category: "accessories",
    price: 2490,
    salePrice: 1990,
    images: img("1588850561407-ed78c282e89b", "1606760227091-3dd870d97f1d"),
    sizes: ONE,
    colors: [C.black, C.red, C.white],
    tags: ["sale"],
    rating: 4.5,
    reviews: 57,
    description: "Structured snapback with embroidered front and flat brim.",
    details: ["Cotton twill", "Adjustable snap closure", "Embroidered logo", "Spot clean"],
    order: 26,
  },
];

export const PRODUCT_TAGS: ProductTag[] = ["new", "bestseller", "sale", "featured"];

export const finalPrice = (p: Product) => p.salePrice ?? p.price;

export function byTag(list: Product[], tag: ProductTag) {
  return list.filter((p) => p.tags.includes(tag));
}

export function relatedProducts(list: Product[], product: Product, limit = 4) {
  const same = list.filter((p) => p.category === product.category && p.id !== product.id);
  const others = list.filter(
    (p) => p.category !== product.category && p.tags.includes("bestseller"),
  );
  return [...same, ...others].slice(0, limit);
}

export function sizesOf(list: Product[]) {
  return Array.from(new Set(list.flatMap((p) => p.sizes)));
}

export function colorsOf(list: Product[]) {
  return Array.from(new Map(list.flatMap((p) => p.colors).map((c) => [c.name, c])).values());
}
