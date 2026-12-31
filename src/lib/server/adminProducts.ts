import "server-only";
import { isValidObjectId } from "mongoose";
import type { ProductInput } from "@/lib/productInput";
import { connectDB } from "./db";
import { ProductModel, type ProductDoc } from "./models/Product";
import { requireAdmin } from "./session";

export type AdminProductRow = {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  salePrice: number | null;
  image: string | null;
  tags: string[];
  published: boolean;
  updatedAt: string;
};

/** All products, including hidden ones. Never cached: admins should always see live data. */
export async function listAdminProducts(): Promise<AdminProductRow[]> {
  await requireAdmin();
  await connectDB();
  const docs = await ProductModel.find().sort({ createdAt: -1 }).lean<ProductDoc[]>();
  return docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    slug: d.slug,
    category: d.category,
    price: d.price,
    salePrice: d.salePrice ?? null,
    image: d.images[0]?.url ?? null,
    tags: [...d.tags],
    published: d.published !== false,
    updatedAt: d.updatedAt.toISOString(),
  }));
}

export async function getProductForEdit(id: string): Promise<(ProductInput & { id: string; slug: string }) | null> {
  await requireAdmin();
  if (!isValidObjectId(id)) return null;
  await connectDB();
  const d = await ProductModel.findById(id).lean<ProductDoc>();
  if (!d) return null;
  return {
    id: String(d._id),
    slug: d.slug,
    name: d.name,
    category: d.category as ProductInput["category"],
    price: d.price,
    salePrice: d.salePrice ?? null,
    images: d.images.map((i) => ({ url: i.url, publicId: i.publicId ?? "", width: i.width ?? undefined, height: i.height ?? undefined })),
    sizes: [...d.sizes],
    colors: d.colors.map((c) => ({ name: c.name, hex: c.hex })),
    tags: [...d.tags] as ProductInput["tags"],
    rating: d.rating ?? 0,
    reviews: d.reviews ?? 0,
    description: d.description ?? "",
    details: [...d.details],
    published: d.published !== false,
  };
}
