import { Pencil, Plus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { getCategory } from "@/data/categories";
import { formatLKR } from "@/lib/format";
import { listAdminProducts } from "@/lib/server/adminProducts";
import { hasDatabase } from "@/lib/server/env";
import { DeleteProductButton, ImportSamplesButton, PublishToggle } from "@/components/admin/ProductActions";
import { adminLinkClass } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Products" };

export default function AdminProductsPage() {
  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-blood">Catalogue</p>
          <h1 className="mt-2 font-display text-4xl uppercase md:text-5xl">Products</h1>
        </div>
        <Link href="/admin/products/new" className={adminLinkClass()}>
          <Plus className="h-4 w-4" /> Add product
        </Link>
      </div>
      <Suspense fallback={<TableSkeleton />}>
        <ProductTable />
      </Suspense>
    </>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-2" aria-hidden>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-2xl bg-ink-800" />
      ))}
    </div>
  );
}

async function ProductTable() {
  if (!hasDatabase()) {
    return (
      <div className="rounded-2xl border border-volt/30 bg-ink-800 p-6 text-sm leading-relaxed text-bone-muted">
        <p className="font-bold text-highlight">No database connected</p>
        <p className="mt-2">Set <code className="text-bone">MONGODB_URI</code> in <code className="text-bone">.env.local</code> and restart the server. Until then the shop shows the sample products.</p>
      </div>
    );
  }

  const products = await listAdminProducts();

  if (!products.length) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-ink-800 px-6 py-14 text-center">
        <h2 className="font-display text-2xl uppercase">No products yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-bone-muted">
          Add your first product, or import the 26 sample products to start from. You can edit or delete them later.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/admin/products/new" className={adminLinkClass()}>
            <Plus className="h-4 w-4" /> Add product
          </Link>
          <ImportSamplesButton />
        </div>
      </div>
    );
  }

  const hidden = products.filter((p) => !p.published).length;

  return (
    <>
      <p className="mb-3 text-sm text-bone-muted">
        {products.length} {products.length === 1 ? "product" : "products"}
        {hidden > 0 && ` · ${hidden} hidden from the shop`}
      </p>
      <ul className="divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-ink-800">
        {products.map((p) => (
          <li key={p.id} className="flex items-center gap-4 p-3 md:p-4">
            <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-ink-700">
              {p.image && <Image src={p.image} alt="" fill sizes="56px" className="object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <Link href={`/admin/products/${p.id}`} className="block truncate font-semibold hover:text-blood-glow">
                {p.name}
              </Link>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-bone-muted">
                <span>{getCategory(p.category)?.name ?? p.category}</span>
                <span className={p.salePrice ? "text-highlight" : "text-bone"}>
                  {formatLKR(p.salePrice ?? p.price)}
                  {p.salePrice && <s className="ml-1.5 text-bone-muted">{formatLKR(p.price)}</s>}
                </span>
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 px-2 py-0.5 uppercase tracking-wider">{t}</span>
                ))}
              </p>
            </div>
            <PublishToggle id={p.id} published={p.published} />
            <Link href={`/admin/products/${p.id}`} aria-label={`Edit ${p.name}`} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-bone-muted hover:border-blood hover:text-white">
              <Pencil className="h-4 w-4" />
            </Link>
            <DeleteProductButton id={p.id} name={p.name} />
          </li>
        ))}
      </ul>
    </>
  );
}
