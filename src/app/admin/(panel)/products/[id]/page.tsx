import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProductForEdit } from "@/lib/server/adminProducts";
import { ProductForm } from "@/components/admin/ProductForm";
import { AdminHeading as Heading } from "@/components/admin/AdminHeading";

export const metadata: Metadata = { title: "Edit product" };

export default function EditProductPage({ params }: PageProps<"/admin/products/[id]">) {
  return (
    <>
      <Heading title="Edit product" />
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-ink-800" />}>
        <EditForm params={params} />
      </Suspense>
    </>
  );
}

async function EditForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductForEdit(id);
  if (!product) notFound();
  return <ProductForm initial={product} />;
}
