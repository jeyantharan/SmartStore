import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sampleProducts, type Product } from "@/data/products";
import { connectDB } from "./db";
import { hasDatabase } from "./env";
import { ProductModel, type ProductDoc } from "./models/Product";

/** Every cached read of products carries this tag; admin changes call updateTag(PRODUCTS_TAG). */
export const PRODUCTS_TAG = "products";

function toProduct(doc: ProductDoc, order: number): Product {
  return {
    id: String(doc._id),
    slug: doc.slug,
    name: doc.name,
    category: doc.category as Product["category"],
    price: doc.price,
    salePrice: doc.salePrice ?? undefined,
    images: doc.images.map((i) => i.url),
    sizes: [...doc.sizes],
    colors: doc.colors.map((c) => ({ name: c.name, hex: c.hex })),
    tags: [...doc.tags] as Product["tags"],
    rating: doc.rating ?? 0,
    reviews: doc.reviews ?? 0,
    description: doc.description ?? "",
    details: [...doc.details],
    order,
  };
}

/** Published products for the shop, newest first. Cached until an admin change. */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG);

  if (!hasDatabase()) return sampleProducts;
  await connectDB();
  const docs = await ProductModel.find({ published: true }).sort({ createdAt: -1 }).lean<ProductDoc[]>();
  return docs.map(toProduct);
}

export async function getProductBySlug(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}
