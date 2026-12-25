import { formatLKR } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Price({
  price,
  salePrice,
  className,
  size = "md",
}: {
  price: number;
  salePrice?: number;
  className?: string;
  size?: "md" | "lg";
}) {
  const onSale = salePrice !== undefined && salePrice < price;
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-bold",
          size === "lg" ? "text-3xl" : "text-base",
          onSale ? "text-blood-glow" : "text-bone",
        )}
      >
        {formatLKR(onSale ? salePrice : price)}
      </span>
      {onSale && (
        <span className={cn("text-bone-muted line-through", size === "lg" ? "text-lg" : "text-sm")}>
          {formatLKR(price)}
        </span>
      )}
    </div>
  );
}
