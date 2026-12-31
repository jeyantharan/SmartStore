"use client";

import { Download, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { deleteProduct, importSampleProducts, setPublished } from "@/app/admin/actions";
import { cn } from "@/lib/utils";
import { AdminButton } from "./ui";

export function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      aria-label={`Delete ${name}`}
      disabled={pending}
      onClick={() => {
        if (!confirm(`Delete "${name}"? Its photos are removed from Cloudinary too. This cannot be undone.`)) return;
        start(async () => {
          const res = await deleteProduct(id);
          if (!res.ok) alert(res.error);
        });
      }}
      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-bone-muted hover:border-blood hover:bg-blood hover:text-snow disabled:opacity-40"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

export function PublishToggle({ id, published }: { id: string; published: boolean }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={published}
      aria-label={published ? "Shown in shop. Click to hide." : "Hidden from shop. Click to show."}
      disabled={pending}
      onClick={() =>
        start(async () => {
          const res = await setPublished(id, !published);
          if (!res.ok) alert(res.error);
        })
      }
      className="hidden items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-bone-muted disabled:opacity-50 sm:flex"
    >
      <span className={cn("relative h-5 w-9 rounded-full transition-colors", published ? "bg-blood" : "bg-ink-600")}>
        <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-snow transition-[left]", published ? "left-[18px]" : "left-0.5")} />
      </span>
      {published ? "Live" : "Hidden"}
    </button>
  );
}

export function ImportSamplesButton() {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string>();
  return (
    <div>
      <AdminButton
        variant="outline"
        disabled={pending}
        onClick={() =>
          start(async () => {
            const res = await importSampleProducts();
            if (!res.ok) setError(res.error);
          })
        }
      >
        <Download className="h-4 w-4" /> {pending ? "Importing…" : "Import sample products"}
      </AdminButton>
      {error && <p className="mt-2 text-xs text-blood-glow">{error}</p>}
    </div>
  );
}
