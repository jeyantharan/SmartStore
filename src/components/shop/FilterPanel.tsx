"use client";

import { Check } from "lucide-react";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { priceBuckets, tagOptions, type ShopFilters } from "@/lib/shopFilters";
import { cn } from "@/lib/utils";

type Update = (patch: Record<string, string | null>) => void;

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-white/10 pb-6">
      <legend className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-blood">{title}</legend>
      {children}
    </fieldset>
  );
}

const toggleIn = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function FilterPanel({ filters, update }: { filters: ShopFilters; update: Update }) {
  const { sizes: allSizes, colors: allColors } = useCatalog();
  return (
    <div className="space-y-6">
      <Group title="Collection">
        <div className="flex flex-wrap gap-2">
          {tagOptions.map((t) => {
            const on = filters.tag === t.key;
            return (
              <button
                key={t.key}
                type="button"
                aria-pressed={on}
                onClick={() => update({ tag: on ? null : t.key })}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all",
                  on ? "border-blood bg-blood text-snow" : "border-white/15 text-bone-muted hover:border-white/40 hover:text-white",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Price">
        <div className="space-y-2">
          {priceBuckets.map((b) => {
            const on = filters.price === b.key;
            return (
              <button
                key={b.key}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => update({ price: on ? null : b.key })}
                className="group flex w-full items-center gap-3 text-left text-sm"
              >
                <span
                  className={cn(
                    "grid h-5 w-5 place-items-center rounded-full border transition-all",
                    on ? "border-blood bg-blood" : "border-white/25 group-hover:border-white/60",
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full bg-snow transition-transform", on ? "scale-100" : "scale-0")} />
                </span>
                <span className={on ? "text-white" : "text-bone-muted group-hover:text-white"}>{b.label}</span>
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Size">
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => {
            const on = filters.sizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                onClick={() => update({ size: toggleIn(filters.sizes, s).join(",") || null })}
                className={cn(
                  "min-w-11 rounded-lg border px-2.5 py-2 text-xs font-bold transition-all",
                  on ? "border-blood bg-blood text-snow" : "border-white/15 text-bone-muted hover:border-white/40 hover:text-white",
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Colour">
        <div className="flex flex-wrap gap-3">
          {allColors.map((c) => {
            const on = filters.colors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                aria-pressed={on}
                aria-label={c.name}
                title={c.name}
                onClick={() => update({ color: toggleIn(filters.colors, c.name).join(",") || null })}
                className={cn(
                  "relative grid h-8 w-8 place-items-center rounded-full ring-2 ring-offset-2 ring-offset-ink transition-all hover:scale-110",
                  on ? "ring-blood" : "ring-transparent",
                )}
                style={{ backgroundColor: c.hex }}
              >
                {on && <Check className="h-4 w-4 text-snow mix-blend-difference" />}
              </button>
            );
          })}
        </div>
      </Group>
    </div>
  );
}
