import { siteConfig } from "@/config/site";

export function deliveryFee(subtotal: number, city?: string) {
  const { localCity, localFee, islandFee, freeOver } = siteConfig.delivery;
  if (subtotal <= 0) return 0;
  if (subtotal >= freeOver) return 0;
  return city === localCity ? localFee : islandFee;
}

export function freeDeliveryProgress(subtotal: number) {
  const { freeOver } = siteConfig.delivery;
  return {
    remaining: Math.max(0, freeOver - subtotal),
    percent: Math.min(100, (subtotal / freeOver) * 100),
  };
}
