import { getProducts } from "@/lib/server/catalog";

/** GET /api/products: the published catalogue as JSON (same cached data the shop uses). */
export async function GET() {
  const products = await getProducts();
  return Response.json({ products });
}
