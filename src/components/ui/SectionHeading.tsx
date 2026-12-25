import type { ReactNode } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  children,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  /** Second line, shown in red. */
  accent?: string;
  children?: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-blood">
          <span className="h-px w-8 bg-blood" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">
        <SplitText text={title} className="block" />
        {accent && <SplitText text={accent} className="block text-blood" delay={0.15} />}
      </h2>
      {children}
    </div>
  );
}
