/** Formats a rupee amount, e.g. 2490 → "Rs. 2,490". Locale-independent so server and client match. */
export function formatLKR(amount: number) {
  const fixed = Math.round(amount).toString();
  return `Rs. ${fixed.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function discountPercent(price: number, salePrice?: number) {
  if (!salePrice || salePrice >= price) return 0;
  return Math.round(((price - salePrice) / price) * 100);
}
