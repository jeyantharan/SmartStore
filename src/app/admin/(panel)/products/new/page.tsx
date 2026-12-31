import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/server/session";
import { AdminHeading as Heading } from "@/components/admin/AdminHeading";
import { ProductForm } from "@/components/admin/ProductForm";

export const metadata: Metadata = { title: "Add product" };

export default function NewProductPage() {
  return (
    <>
      <Heading title="Add product" />
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-ink-800" />}>
        <AuthorisedForm />
      </Suspense>
    </>
  );
}

async function AuthorisedForm() {
  await requireAdmin();
  return <ProductForm />;
}
