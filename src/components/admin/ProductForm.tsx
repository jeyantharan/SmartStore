"use client";

import { ExternalLink, Plus, Save, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, useTransition } from "react";
import { discardUploads, saveProduct } from "@/app/admin/actions";
import { categories } from "@/data/categories";
import type { ProductTag } from "@/data/products";
import type { FieldErrors, ProductInput } from "@/lib/productInput";
import { cn } from "@/lib/utils";
import { ImageUploader } from "./ImageUploader";
import { AdminButton, Field, Panel, adminLinkClass, inputClass } from "./ui";

const SIZE_PRESETS = [
  { label: "Clothing", sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
  { label: "Shoes", sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"] },
  { label: "Other", sizes: ["One Size"] },
];

const COLOR_PRESETS = [
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#f2f2f2" },
  { name: "Red", hex: "#d10a0a" },
  { name: "Navy", hex: "#1c2541" },
  { name: "Beige", hex: "#d6c3a5" },
  { name: "Olive", hex: "#5b6236" },
  { name: "Grey", hex: "#7d7d7d" },
  { name: "Denim", hex: "#3d5a80" },
  { name: "Brown", hex: "#6b4226" },
  { name: "Gold", hex: "#c9a227" },
  { name: "Rose", hex: "#d98c9a" },
  { name: "Silver", hex: "#c0c0c0" },
];

const TAGS: { key: ProductTag; label: string; hint: string }[] = [
  { key: "new", label: "New", hint: "Shows a NEW badge" },
  { key: "featured", label: "Featured", hint: "Listed first under Featured" },
  { key: "bestseller", label: "Best seller", hint: "Appears in the Best sellers carousel" },
  { key: "sale", label: "On sale", hint: "Included in the On sale filter" },
];

const EMPTY: ProductInput = {
  name: "",
  category: "men",
  price: 0,
  salePrice: null,
  images: [],
  sizes: [],
  colors: [],
  tags: ["new"],
  rating: 0,
  reviews: 0,
  description: "",
  details: [],
  published: true,
};

type Initial = ProductInput & { id: string; slug: string };

export function ProductForm({ initial }: { initial?: Initial }) {
  const router = useRouter();
  const uid = useId();
  const [form, setForm] = useState<ProductInput>(initial ?? EMPTY);
  const [price, setPrice] = useState(initial ? String(initial.price) : "");
  const [salePrice, setSalePrice] = useState(initial?.salePrice ? String(initial.salePrice) : "");
  const [details, setDetails] = useState((initial?.details ?? []).join("\n"));
  const [customSize, setCustomSize] = useState("");
  const [customColor, setCustomColor] = useState({ name: "", hex: "#e10600" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string>();
  const [uploading, setUploading] = useState(false);
  const [saving, start] = useTransition();
  // Photos already saved on the product; anything else was uploaded in this session.
  const savedIds = useRef(new Set((initial?.images ?? []).map((i) => i.publicId)));

  const set = <K extends keyof ProductInput>(key: K, value: ProductInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  const id = (name: string) => `${uid}-${name}`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(undefined);
    const payload: ProductInput = {
      ...form,
      price: Number(price),
      salePrice: salePrice.trim() ? Number(salePrice) : null,
      details: details.split("\n").map((d) => d.trim()).filter(Boolean),
    };
    start(async () => {
      const res = await saveProduct(payload, initial?.id);
      if (res.ok) {
        router.push("/admin");
        return;
      }
      setErrors(res.fieldErrors ?? {});
      setMessage(res.error);
    });
  }

  return (
    <form onSubmit={submit} noValidate className="pb-28">
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Panel title="Details">
            <div className="space-y-5">
              <Field label="Product name" htmlFor={id("name")} error={errors.name}>
                <input
                  id={id("name")}
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  maxLength={120}
                  placeholder="e.g. Classic Denim Jacket"
                  aria-invalid={Boolean(errors.name)}
                  className={inputClass}
                />
              </Field>
              <Field label="Description" htmlFor={id("desc")} hint="Shown on the product page.">
                <textarea
                  id={id("desc")}
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  rows={4}
                  maxLength={4000}
                  className={cn(inputClass, "h-auto py-3 leading-relaxed")}
                />
              </Field>
              <Field label="Product details" htmlFor={id("details")} hint="One per line, e.g. 100% cotton, Machine wash cold.">
                <textarea
                  id={id("details")}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={4}
                  className={cn(inputClass, "h-auto py-3 leading-relaxed")}
                />
              </Field>
            </div>
          </Panel>

          <Panel title="Photos">
            <ImageUploader
              images={form.images}
              error={errors.images}
              onBusyChange={setUploading}
              onChange={(update) => {
                setForm((f) => ({ ...f, images: update(f.images) }));
                setErrors((e) => ({ ...e, images: undefined }));
              }}
              onRemove={(img) => {
                setForm((f) => ({ ...f, images: f.images.filter((x) => x.url !== img.url) }));
                // Unsaved uploads are deleted right away; saved ones are deleted when the product is saved.
                if (img.publicId && !savedIds.current.has(img.publicId)) void discardUploads([img.publicId]);
              }}
            />
          </Panel>

          <Panel title="Sizes & colours">
            <div className="space-y-6">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-bone-muted">Sizes</p>
                <div className="space-y-3">
                  {SIZE_PRESETS.map((g) => (
                    <div key={g.label} className="flex flex-wrap items-center gap-2">
                      <span className="w-16 text-xs text-bone-muted">{g.label}</span>
                      {g.sizes.map((s) => (
                        <Chip key={s} active={form.sizes.includes(s)} onClick={() => set("sizes", toggle(form.sizes, s))}>
                          {s}
                        </Chip>
                      ))}
                    </div>
                  ))}
                  {form.sizes.filter((s) => !SIZE_PRESETS.some((g) => g.sizes.includes(s))).length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-16 text-xs text-bone-muted">Custom</span>
                      {form.sizes
                        .filter((s) => !SIZE_PRESETS.some((g) => g.sizes.includes(s)))
                        .map((s) => (
                          <Chip key={s} active onClick={() => set("sizes", toggle(form.sizes, s))}>
                            {s} <X className="h-3 w-3" />
                          </Chip>
                        ))}
                    </div>
                  )}
                  <div className="flex gap-2 pt-1">
                    <input
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomSize();
                        }
                      }}
                      placeholder="Other size, e.g. 50ml or 28"
                      maxLength={20}
                      aria-label="Custom size"
                      className={cn(inputClass, "h-10 max-w-56")}
                    />
                    <AdminButton variant="outline" className="h-10" onClick={addCustomSize}>
                      <Plus className="h-4 w-4" /> Add
                    </AdminButton>
                  </div>
                </div>
                <p className="mt-3 text-xs text-bone-muted/80">Leave empty if the product has no sizes.</p>
              </div>

              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-bone-muted">Colours</p>
                <div className="flex flex-wrap gap-2">
                  {COLOR_PRESETS.map((c) => {
                    const active = form.colors.some((x) => x.name === c.name);
                    return (
                      <Chip
                        key={c.name}
                        active={active}
                        onClick={() =>
                          set("colors", active ? form.colors.filter((x) => x.name !== c.name) : [...form.colors, c])
                        }
                      >
                        <span className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30" style={{ background: c.hex }} />
                        {c.name}
                      </Chip>
                    );
                  })}
                  {form.colors
                    .filter((c) => !COLOR_PRESETS.some((p) => p.name === c.name))
                    .map((c) => (
                      <Chip key={c.name} active onClick={() => set("colors", form.colors.filter((x) => x.name !== c.name))}>
                        <span className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30" style={{ background: c.hex }} />
                        {c.name} <X className="h-3 w-3" />
                      </Chip>
                    ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <input
                    type="color"
                    value={customColor.hex}
                    onChange={(e) => setCustomColor((c) => ({ ...c, hex: e.target.value }))}
                    aria-label="Custom colour"
                    className="h-10 w-12 cursor-pointer rounded-lg border border-white/10 bg-ink p-1"
                  />
                  <input
                    value={customColor.name}
                    onChange={(e) => setCustomColor((c) => ({ ...c, name: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addCustomColor();
                      }
                    }}
                    placeholder="Colour name, e.g. Maroon"
                    maxLength={40}
                    aria-label="Custom colour name"
                    className={cn(inputClass, "h-10 max-w-56")}
                  />
                  <AdminButton variant="outline" className="h-10" onClick={addCustomColor}>
                    <Plus className="h-4 w-4" /> Add
                  </AdminButton>
                </div>
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Pricing">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Price (Rs.)" htmlFor={id("price")} error={errors.price}>
                <input
                  id={id("price")}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={price}
                  onChange={(e) => {
                    setPrice(e.target.value);
                    setErrors((er) => ({ ...er, price: undefined }));
                  }}
                  aria-invalid={Boolean(errors.price)}
                  className={inputClass}
                />
              </Field>
              <Field label="Sale price" htmlFor={id("sale")} error={errors.salePrice} hint="Optional">
                <input
                  id={id("sale")}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={salePrice}
                  onChange={(e) => {
                    setSalePrice(e.target.value);
                    setErrors((er) => ({ ...er, salePrice: undefined }));
                  }}
                  aria-invalid={Boolean(errors.salePrice)}
                  className={inputClass}
                />
              </Field>
            </div>
          </Panel>

          <Panel title="Organise">
            <div className="space-y-5">
              <Field label="Category" htmlFor={id("cat")} error={errors.category}>
                <select
                  id={id("cat")}
                  value={form.category}
                  onChange={(e) => set("category", e.target.value as ProductInput["category"])}
                  className={inputClass}
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <fieldset>
                <legend className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-bone-muted">Labels</legend>
                <div className="space-y-2.5">
                  {TAGS.map((t) => (
                    <label key={t.key} className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.tags.includes(t.key)}
                        onChange={() => set("tags", toggle(form.tags, t.key))}
                        className="mt-0.5 h-4 w-4 accent-[#e10600]"
                      />
                      <span className="text-sm">
                        {t.label}
                        <span className="block text-xs text-bone-muted">{t.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 p-3">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => set("published", e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#e10600]"
                />
                <span className="text-sm">
                  Show in shop
                  <span className="block text-xs text-bone-muted">Untick to save it as hidden.</span>
                </span>
              </label>
            </div>
          </Panel>

          <Panel title="Rating">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Stars (0–5)" htmlFor={id("rating")}>
                <input
                  id={id("rating")}
                  type="number"
                  min={0}
                  max={5}
                  step={0.1}
                  value={form.rating}
                  onChange={(e) => set("rating", Number(e.target.value))}
                  className={inputClass}
                />
              </Field>
              <Field label="Reviews" htmlFor={id("reviews")}>
                <input
                  id={id("reviews")}
                  type="number"
                  min={0}
                  value={form.reviews}
                  onChange={(e) => set("reviews", Number(e.target.value))}
                  className={inputClass}
                />
              </Field>
            </div>
          </Panel>

          {initial && (
            <a href={`/product/${initial.slug}`} target="_blank" rel="noreferrer" className={cn(adminLinkClass("outline"), "w-full")}>
              <ExternalLink className="h-4 w-4" /> View in shop
            </a>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 md:px-6">
          <p className="min-w-0 flex-1 truncate text-sm" role="status">
            {message ? (
              <span className="font-semibold text-blood-glow">{message}</span>
            ) : uploading ? (
              <span className="text-bone-muted">Uploading photos…</span>
            ) : (
              <span className="text-bone-muted">{initial ? "Editing" : "New product"}</span>
            )}
          </p>
          <Link href="/admin" className={adminLinkClass("ghost")}>
            Cancel
          </Link>
          <AdminButton type="submit" disabled={saving || uploading}>
            <Save className="h-4 w-4" /> {saving ? "Saving…" : initial ? "Save changes" : "Add product"}
          </AdminButton>
        </div>
      </div>
    </form>
  );

  function addCustomSize() {
    const s = customSize.trim();
    if (s && !form.sizes.includes(s)) set("sizes", [...form.sizes, s]);
    setCustomSize("");
  }

  function addCustomColor() {
    const name = customColor.name.trim();
    if (!name || form.colors.some((c) => c.name.toLowerCase() === name.toLowerCase())) return;
    set("colors", [...form.colors, { name, hex: customColor.hex }]);
    setCustomColor((c) => ({ ...c, name: "" }));
  }
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors",
        active ? "border-blood bg-blood text-snow" : "border-white/15 text-bone-muted hover:border-white/40 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}
