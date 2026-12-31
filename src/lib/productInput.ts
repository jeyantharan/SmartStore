import { CATEGORY_SLUGS, type CategorySlug } from "@/data/categories";
import { PRODUCT_TAGS, type ProductColor, type ProductTag } from "@/data/products";

/** What the admin form sends. Validated again on the server. */
export type ProductInput = {
  name: string;
  category: CategorySlug;
  price: number;
  salePrice: number | null;
  images: { url: string; publicId: string; width?: number; height?: number }[];
  sizes: string[];
  colors: ProductColor[];
  tags: ProductTag[];
  rating: number;
  reviews: number;
  description: string;
  details: string[];
  published: boolean;
};

export type FieldErrors = Partial<Record<keyof ProductInput, string>>;

export const MAX_PRODUCT_IMAGES = 8;

const ALLOWED_IMAGE_HOSTS = ["res.cloudinary.com", "images.unsplash.com"];

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const cleanList = (v: unknown, maxItems: number, maxLen: number) =>
  Array.isArray(v) ? [...new Set(v.map((x) => clean(x, maxLen)).filter(Boolean))].slice(0, maxItems) : [];

/** Checks and normalises untrusted input. Returns either clean data or field errors. */
export function validateProductInput(raw: unknown): { data: ProductInput } | { errors: FieldErrors } {
  const r = (raw ?? {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  const name = clean(r.name, 120);
  if (name.length < 2) errors.name = "Enter a product name.";

  const category = r.category as CategorySlug;
  if (!CATEGORY_SLUGS.includes(category)) errors.category = "Choose a category.";

  const price = Number(r.price);
  if (!Number.isFinite(price) || price <= 0) errors.price = "Enter a price above 0.";

  const salePrice = r.salePrice === null || r.salePrice === "" || r.salePrice === undefined ? null : Number(r.salePrice);
  if (salePrice !== null && (!Number.isFinite(salePrice) || salePrice <= 0 || salePrice >= price)) {
    errors.salePrice = "Sale price must be above 0 and below the normal price.";
  }

  const images = (Array.isArray(r.images) ? r.images : []).flatMap((img) => {
    const i = (img ?? {}) as Record<string, unknown>;
    try {
      const url = new URL(String(i.url));
      if (url.protocol !== "https:" || !ALLOWED_IMAGE_HOSTS.includes(url.hostname)) return [];
      return [{
        url: url.toString(),
        publicId: clean(i.publicId, 200),
        width: Number(i.width) || undefined,
        height: Number(i.height) || undefined,
      }];
    } catch {
      return [];
    }
  }).slice(0, MAX_PRODUCT_IMAGES);
  if (!images.length) errors.images = "Upload at least one photo.";

  const colors = (Array.isArray(r.colors) ? r.colors : []).flatMap((c) => {
    const o = (c ?? {}) as Record<string, unknown>;
    const n = clean(o.name, 40);
    const hex = clean(o.hex, 7);
    return n && /^#[0-9a-fA-F]{6}$/.test(hex) ? [{ name: n, hex: hex.toLowerCase() }] : [];
  }).slice(0, 20);

  const tags = cleanList(r.tags, 4, 20).filter((t): t is ProductTag => PRODUCT_TAGS.includes(t as ProductTag));

  const rating = Math.min(5, Math.max(0, Number(r.rating) || 0));
  const reviews = Math.max(0, Math.floor(Number(r.reviews) || 0));

  if (Object.keys(errors).length) return { errors };
  return {
    data: {
      name,
      category,
      price: Math.round(price),
      salePrice: salePrice === null ? null : Math.round(salePrice),
      images,
      sizes: cleanList(r.sizes, 30, 20),
      colors,
      tags,
      rating: Math.round(rating * 10) / 10,
      reviews,
      description: clean(r.description, 4000),
      details: cleanList(r.details, 20, 200),
      published: r.published !== false,
    },
  };
}

export function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "product"
  );
}
