import { siteConfig } from "@/config/site";
import { formatLKR } from "./format";

export type OrderLine = {
  name: string;
  size?: string;
  color?: string;
  qty: number;
  price: number;
};

export type Customer = {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  notes?: string;
  payment: string;
};

export function getWhatsAppUrl(text: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

function variant(line: OrderLine) {
  const parts = [
    line.size && line.size !== "One Size" ? `Size ${line.size}` : null,
    line.color ? line.color : null,
  ].filter(Boolean);
  return parts.length ? ` (${parts.join(", ")})` : "";
}

export function buildOrderMessage(input: {
  orderId: string;
  lines: OrderLine[];
  subtotal: number;
  delivery: number;
  customer: Customer;
}) {
  const { orderId, lines, subtotal, delivery, customer } = input;
  const total = subtotal + delivery;

  const items = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.name}${variant(l)}\n    ${l.qty} × ${formatLKR(l.price)} = ${formatLKR(l.qty * l.price)}`,
    )
    .join("\n");

  return [
    `🛍️ *New Order — ${siteConfig.name}*`,
    `Order ID: *${orderId}*`,
    "",
    "*Items*",
    items,
    "",
    `Subtotal: ${formatLKR(subtotal)}`,
    `Delivery: ${formatLKR(delivery)}`,
    `*Total: ${formatLKR(total)}*`,
    "",
    "*Customer*",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    customer.email ? `Email: ${customer.email}` : null,
    `Address: ${customer.address}, ${customer.city}`,
    `Payment: ${customer.payment}`,
    customer.notes ? `Notes: ${customer.notes}` : null,
    "",
    "Please confirm my order. Thank you!",
  ]
    .filter((line) => line !== null)
    .join("\n");
}

/** Enquiry for everything in the bag. There is no checkout: the shop replies on WhatsApp. */
export function buildEnquiryMessage(lines: OrderLine[]) {
  const items = lines
    .map((l, i) => `${i + 1}. *${l.name}*${variant(l)}\n    Qty ${l.qty} × ${formatLKR(l.price)}`)
    .join("\n");
  const total = lines.reduce((sum, l) => sum + l.qty * l.price, 0);
  return [
    `Hi ${siteConfig.name}! I'd like to ask about ${lines.length === 1 ? "this item" : "these items"}:`,
    "",
    items,
    "",
    `Items total: ${formatLKR(total)}`,
    "",
    lines.length === 1 ? "Is it available?" : "Are they available?",
  ].join("\n");
}

export function buildBuyNowMessage(line: OrderLine, productUrl?: string) {
  return [
    `Hi ${siteConfig.name}! I'd like to ask about this item:`,
    "",
    `*${line.name}*${variant(line)}`,
    `Qty: ${line.qty} × ${formatLKR(line.price)} = ${formatLKR(line.qty * line.price)}`,
    productUrl ? `\n${productUrl}` : null,
    "",
    "Is it available?",
  ]
    .filter((l) => l !== null)
    .join("\n");
}

/** Called from an event handler only (uses Date.now). */
export function generateOrderId() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.floor(Math.random() * 1296)
    .toString(36)
    .toUpperCase()
    .padStart(2, "0");
  return `SS-${stamp}${rand}`;
}
