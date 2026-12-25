import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "./LogoMark";

/** Brand logo: heart-and-bag mark, gold "Smart Store" wordmark and optional tagline. */
const sizes = {
  md: {
    mark: "h-12 md:h-[3.35rem]",
    name: "text-[1.45rem] md:text-[1.7rem]",
    tagline: "text-[9px] md:text-[9.5px]",
  },
  lg: {
    mark: "h-16",
    name: "text-[1.85rem]",
    tagline: "text-[9.5px]",
  },
} as const;

export function Logo({
  className,
  onClick,
  tagline = false,
  size = "md",
}: {
  className?: string;
  onClick?: () => void;
  /** Show "Expect more. Pay less." under the name (hidden on very small screens). */
  tagline?: boolean;
  size?: keyof typeof sizes;
}) {
  const s = sizes[size];
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.name} home`}
      className={cn("group inline-flex items-center gap-2.5 md:gap-3", className)}
    >
      <LogoMark
        className={cn(s.mark, "w-auto shrink-0 transition-transform duration-500 ease-out-expo group-hover:-rotate-6")}
      />
      <span className="flex flex-col leading-none">
        <span className={cn("whitespace-nowrap font-brand font-bold tracking-tight text-gold", s.name)}>{siteConfig.name}</span>
        {tagline && (
          <span
            className={cn("mt-1.5 hidden whitespace-nowrap font-extrabold uppercase tracking-[0.26em] text-gold sm:block", s.tagline)}
          >
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
