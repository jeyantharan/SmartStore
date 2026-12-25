import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Your bag" };

export default function CartPage() {
  return (
    <>
      <PageHeader eyebrow="Ready when you are" title="Your" accent="bag" />
      <div className="mx-auto max-w-7xl px-6">
        <CartPageClient />
      </div>
    </>
  );
}
