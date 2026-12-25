import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Yellow star rating (one of the few places yellow is used). */
export function Stars({ rating, reviews, className }: { rating: number; reviews?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-3.5 w-3.5",
              i < Math.round(rating) ? "fill-volt text-volt" : "fill-ink-600 text-ink-600",
            )}
          />
        ))}
      </div>
      <span className="text-xs text-bone-muted">
        {rating.toFixed(1)}
        {reviews !== undefined && ` (${reviews})`}
      </span>
    </div>
  );
}
