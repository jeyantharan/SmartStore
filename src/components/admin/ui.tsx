import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared admin form styles. Plain and readable rather than animated. */
export const inputClass =
  "h-11 w-full rounded-xl border border-white/10 bg-ink px-4 text-sm text-bone outline-none transition-colors placeholder:text-bone-muted/60 focus:border-blood aria-[invalid=true]:border-blood";

export function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={htmlFor} className="block text-xs font-bold uppercase tracking-[0.18em] text-bone-muted">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-xs font-semibold text-blood-glow" role="alert">{error}</p>
      ) : (
        hint && <p className="text-xs text-bone-muted/80">{hint}</p>
      )}
    </div>
  );
}

export function Panel({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border border-white/10 bg-ink-800 p-5 md:p-6", className)}>
      {title && <h2 className="mb-5 font-display text-xl uppercase tracking-wide">{title}</h2>}
      {children}
    </section>
  );
}

type BtnVariant = "primary" | "outline" | "danger" | "ghost";
const btn: Record<BtnVariant, string> = {
  primary: "bg-blood text-snow hover:bg-blood-dark",
  outline: "border border-white/15 text-bone hover:border-blood",
  danger: "border border-blood/40 text-blood-glow hover:bg-blood hover:text-snow",
  ghost: "text-bone-muted hover:text-white",
};

export function AdminButton({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: BtnVariant }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-xs font-bold uppercase tracking-wider transition-colors disabled:pointer-events-none disabled:opacity-50",
        btn[variant],
        className,
      )}
    />
  );
}

export const adminLinkClass = (variant: BtnVariant = "primary") =>
  cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-xs font-bold uppercase tracking-wider transition-colors",
    btn[variant],
  );
