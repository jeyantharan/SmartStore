import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold uppercase tracking-wider transition-[color,background-color,border-color,transform] duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-blood text-white hover:bg-blood-dark shadow-[0_10px_40px_-10px_rgba(225,6,0,.7)]",
  ghost: "text-bone hover:text-blood",
  outline: "border border-bone/25 text-bone hover:border-blood hover:text-white",
  light: "bg-bone text-ink hover:bg-white",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-xs",
  md: "h-12 px-7 text-sm",
  lg: "h-14 px-9 text-sm",
};

/** Text that slides up and is replaced by a copy on hover. */
function Label({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <span className="inline-flex items-center gap-2 transition-transform duration-500 ease-out-expo group-hover/btn:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 inline-flex translate-y-full items-center gap-2 transition-transform duration-500 ease-out-expo group-hover/btn:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

/** Red fill that sweeps in from the bottom on hover (for outline buttons). */
function Sweep({ variant }: { variant: Variant }) {
  if (variant !== "outline") return null;
  return (
    <span
      aria-hidden
      className="absolute inset-0 -z-10 translate-y-full rounded-full bg-blood transition-transform duration-500 ease-out-expo group-hover/btn:translate-y-0"
    />
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Common & ComponentProps<"button">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], "isolate", className)} {...props}>
      <Sweep variant={variant} />
      <Label>{children}</Label>
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], "isolate", className)} {...props}>
      <Sweep variant={variant} />
      <Label>{children}</Label>
    </Link>
  );
}

export function ButtonAnchor({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Common & ComponentProps<"a">) {
  return (
    <a className={cn(base, variants[variant], sizes[size], "isolate", className)} {...props}>
      <Sweep variant={variant} />
      <Label>{children}</Label>
    </a>
  );
}
