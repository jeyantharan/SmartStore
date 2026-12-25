import type { Metadata } from "next";
import { CheckoutClient } from "@/components/cart/CheckoutClient";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <PageHeader eyebrow="Almost there" title="Check" accent="out" />
      <div className="mx-auto max-w-7xl px-6">
        <CheckoutClient />
      </div>
    </>
  );
}
