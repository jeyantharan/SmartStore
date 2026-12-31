"use client";

import { ArrowLeft, ArrowRight, ImagePlus, Loader2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { ProductInput } from "@/lib/productInput";
import { MAX_PRODUCT_IMAGES } from "@/lib/productInput";
import { cn } from "@/lib/utils";

type Img = ProductInput["images"][number];
type Pending = { key: string; preview: string; name: string; error?: string };

const MAX_MB = 5;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];

/** Uploads each photo to /api/admin/upload (multer + Cloudinary) and keeps the order. First photo is the cover. */
export function ImageUploader({
  images,
  onChange,
  onBusyChange,
  onRemove,
  error,
}: {
  images: Img[];
  onChange: (update: (prev: Img[]) => Img[]) => void;
  onBusyChange: (busy: boolean) => void;
  onRemove: (image: Img) => void;
  error?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Pending[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const active = useRef(0);

  const room = MAX_PRODUCT_IMAGES - images.length - pending.filter((p) => !p.error).length;

  async function uploadOne(file: File, key: string) {
    const body = new FormData();
    body.append("images", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const json = (await res.json().catch(() => ({}))) as { images?: Img[]; error?: string };
      if (!res.ok || !json.images?.length) throw new Error(json.error ?? `Upload failed (${res.status})`);
      onChange((prev) => [...prev, ...json.images!]);
      setPending((list) => {
        const done = list.find((p) => p.key === key);
        if (done) URL.revokeObjectURL(done.preview);
        return list.filter((p) => p.key !== key);
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Upload failed";
      setPending((list) => list.map((p) => (p.key === key ? { ...p, error: message } : p)));
    } finally {
      active.current -= 1;
      if (active.current === 0) onBusyChange(false);
    }
  }

  function addFiles(files: FileList | File[]) {
    const accepted: { file: File; item: Pending }[] = [];
    const rejected: Pending[] = [];
    for (const file of Array.from(files)) {
      const item = { key: crypto.randomUUID(), preview: URL.createObjectURL(file), name: file.name };
      if (!TYPES.includes(file.type)) rejected.push({ ...item, error: "Not a JPG, PNG, WebP, AVIF or GIF" });
      else if (file.size > MAX_MB * 1024 * 1024) rejected.push({ ...item, error: `Larger than ${MAX_MB} MB` });
      else if (accepted.length >= room) rejected.push({ ...item, error: `Max ${MAX_PRODUCT_IMAGES} photos` });
      else accepted.push({ file, item });
    }
    setPending((list) => [...list, ...accepted.map((a) => a.item), ...rejected]);
    if (accepted.length) {
      if (active.current === 0) onBusyChange(true);
      active.current += accepted.length;
      // One file per request keeps each request small.
      accepted.forEach(({ file, item }) => void uploadOne(file, item.key));
    }
  }

  const move = (i: number, d: -1 | 1) =>
    onChange((prev) => {
      const next = [...prev];
      const j = i + d;
      if (j < 0 || j >= next.length) return prev;
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const dismiss = (key: string) =>
    setPending((list) => {
      const item = list.find((p) => p.key === key);
      if (item) URL.revokeObjectURL(item.preview);
      return list.filter((p) => p.key !== key);
    });

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {images.map((img, i) => (
          <figure key={img.url} className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-ink-700 ring-1 ring-white/10">
            <Image src={img.url} alt={`Photo ${i + 1}`} fill sizes="200px" className="object-cover" />
            {i === 0 && (
              <span className="absolute left-2 top-2 rounded-full bg-blood px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-snow">
                Cover
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1 bg-gradient-to-t from-ink/90 to-transparent p-2 pt-6">
              <span className="flex gap-1">
                <IconBtn label="Move left" disabled={i === 0} onClick={() => move(i, -1)}>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </IconBtn>
                <IconBtn label="Move right" disabled={i === images.length - 1} onClick={() => move(i, 1)}>
                  <ArrowRight className="h-3.5 w-3.5" />
                </IconBtn>
              </span>
              <IconBtn label="Remove photo" onClick={() => onRemove(img)}>
                <X className="h-3.5 w-3.5" />
              </IconBtn>
            </div>
          </figure>
        ))}

        {pending.map((p) => (
          <figure key={p.key} className="relative aspect-[3/4] overflow-hidden rounded-xl bg-ink-700 ring-1 ring-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
            <img src={p.preview} alt="" className={cn("h-full w-full object-cover", p.error ? "opacity-30" : "opacity-50")} />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-2 text-center text-[11px] font-semibold">
              {p.error ? (
                <>
                  <span className="text-blood-glow">{p.error}</span>
                  <button type="button" onClick={() => dismiss(p.key)} className="underline">Dismiss</button>
                </>
              ) : (
                <>
                  <Loader2 className="h-6 w-6 animate-spin text-snow" />
                  <span>Uploading…</span>
                </>
              )}
            </figcaption>
          </figure>
        ))}

        {room > 0 && (
          <button
            type="button"
            onClick={() => input.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              addFiles(e.dataTransfer.files);
            }}
            className={cn(
              "flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed text-xs font-semibold text-bone-muted transition-colors hover:border-blood hover:text-white",
              dragOver ? "border-blood bg-blood/10 text-white" : error ? "border-blood/60" : "border-white/15",
            )}
          >
            <ImagePlus className="h-6 w-6" />
            Add photos
            <span className="font-normal text-bone-muted/70">or drop here</span>
          </button>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept={TYPES.join(",")}
        multiple
        hidden
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <p className={cn("mt-3 text-xs", error ? "font-semibold text-blood-glow" : "text-bone-muted/80")} role={error ? "alert" : undefined}>
        {error ?? `Up to ${MAX_PRODUCT_IMAGES} photos, ${MAX_MB} MB each. The first photo is the cover; the second shows on hover.`}
      </p>
    </div>
  );
}

function IconBtn({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-7 w-7 place-items-center rounded-full bg-ink/80 text-white hover:bg-blood disabled:opacity-30"
    >
      {children}
    </button>
  );
}
