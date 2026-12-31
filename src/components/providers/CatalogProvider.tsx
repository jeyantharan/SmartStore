"use client";

import { createContext, use, useMemo, type ReactNode } from "react";
import { colorsOf, sizesOf, type Product, type ProductColor } from "@/data/products";

type Catalog = { products: Product[]; sizes: string[]; colors: ProductColor[] };

const CatalogContext = createContext<Catalog | null>(null);

/** Makes the product list (from MongoDB, or the samples) available to client components. */
export function CatalogProvider({ products, children }: { products: Product[]; children: ReactNode }) {
  const value = useMemo(() => ({ products, sizes: sizesOf(products), colors: colorsOf(products) }), [products]);
  return <CatalogContext value={value}>{children}</CatalogContext>;
}

export function useCatalog() {
  const catalog = use(CatalogContext);
  if (!catalog) throw new Error("useCatalog must be used inside <CatalogProvider>");
  return catalog;
}
