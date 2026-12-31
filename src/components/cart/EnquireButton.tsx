"use client";

import { getWhatsAppUrl, buildEnquiryMessage } from "@/lib/whatsapp";
import type { CartItem } from "@/store/cart";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { ButtonAnchor } from "@/components/ui/Button";

/** Opens WhatsApp with every item in the bag listed, ready to send. */
export function EnquireButton({ items, className, size }: { items: CartItem[]; className?: string; size?: "sm" | "md" | "lg" }) {
  const href = getWhatsAppUrl(
    buildEnquiryMessage(items.map((i) => ({ name: i.name, size: i.size, color: i.color, qty: i.qty, price: i.price }))),
  );
  return (
    <ButtonAnchor href={href} target="_blank" rel="noreferrer" size={size} className={className}>
      <WhatsAppIcon className="h-5 w-5" /> Enquire on WhatsApp
    </ButtonAnchor>
  );
}
