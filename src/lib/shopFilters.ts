import type { CategorySlug } from "@/data/categories";
import { finalPrice, type Product, type ProductTag } from "@/data/products";

export const priceBuckets = [
  { key: "u3", label: "Under Rs. 3,000", min: 0, max: 3000 },
  { key: "3-7", label: "Rs. 3,000 – 7,500", min: 3000, max: 7500 },
  { key: "7-15", label: "Rs. 7,500 – 15,000", min: 7500, max: 15000 },
  { key: "15p", label: "Rs. 15,000+", min: 15000, max: Infinity },
] as const;

export const sortOptions = [
  { key: "featured", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "price-asc", label: "Price: Low to high" },
  { key: "price-desc", label: "Price: High to low" },
  { key: "rating", label: "Top rated" },
] as const;

export const tagOptions: { key: ProductTag; label: string }[] = [
  { key: "sale", label: "On sale" },
  { key: "new", label: "New in" },
  { key: "bestseller", label: "Best sellers" },
];

export type ShopFilters = {
  category: CategorySlug | "all";
  q: string;
  sort: string;
  price: string | null;
  sizes: string[];
  colors: string[];
  tag: ProductTag | null;
};

export function readFilters(params: URLSearchParams): ShopFilters {
  const list = (k: string) => (params.get(k) ?? "").split(",").filter(Boolean);
  return {
    category: (params.get("category") as CategorySlug) ?? "all",
    q: params.get("q") ?? "",
    sort: params.get("sort") ?? "featured",
    price: params.get("price"),
    sizes: list("size"),
    colors: list("color"),
    tag: (params.get("tag") as ProductTag) ?? null,
  };
}

export function applyFilters(all: Product[], f: ShopFilters) {
  const term = f.q.trim().toLowerCase();
  const bucket = priceBuckets.find((b) => b.key === f.price);

  const list = all.filter((p) => {
    if (f.category !== "all" && p.category !== f.category) return false;
    if (f.tag && !p.tags.includes(f.tag)) return false;
    if (term && !(`${p.name} ${p.category} ${p.colors.map((c) => c.name).join(" ")}`.toLowerCase().includes(term))) return false;
    if (bucket) {
      const price = finalPrice(p);
      if (price < bucket.min || price >= bucket.max) return false;
    }
    if (f.sizes.length && !p.sizes.some((s) => f.sizes.includes(s))) return false;
    if (f.colors.length && !p.colors.some((c) => f.colors.includes(c.name))) return false;
    return true;
  });

  const sorted = [...list];
  switch (f.sort) {
    case "newest":
      sorted.sort((a, b) => a.order - b.order);
      break;
    case "price-asc":
      sorted.sort((a, b) => finalPrice(a) - finalPrice(b));
      break;
    case "price-desc":
      sorted.sort((a, b) => finalPrice(b) - finalPrice(a));
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    default:
      sorted.sort(
        (a, b) =>
          Number(b.tags.includes("featured")) - Number(a.tags.includes("featured")) || a.order - b.order,
      );
  }
  return sorted;
}
