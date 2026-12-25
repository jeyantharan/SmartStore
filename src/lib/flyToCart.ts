import { prefersReducedMotion } from "./utils";

/**
 * Clones the product image and flies it in an arc to the cart icon in the navbar
 * (the element with [data-cart-target]). Pure DOM + Web Animations API.
 */
export function flyToCart(source: HTMLElement | null) {
  if (!source || prefersReducedMotion()) return;
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  const img = source.querySelector("img") as HTMLImageElement | null;
  if (!target || !img) return;

  const s = source.getBoundingClientRect();
  const t = target.getBoundingClientRect();
  if (s.width === 0 || t.width === 0) return;

  const size = Math.min(s.width, s.height, 220);
  const startX = s.left + s.width / 2 - size / 2;
  const startY = s.top + s.height / 2 - size / 2;
  const dx = t.left + t.width / 2 - (startX + size / 2);
  const dy = t.top + t.height / 2 - (startY + size / 2);

  const clone = document.createElement("img");
  clone.src = img.currentSrc || img.src;
  clone.alt = "";
  Object.assign(clone.style, {
    position: "fixed",
    left: `${startX}px`,
    top: `${startY}px`,
    width: `${size}px`,
    height: `${size}px`,
    objectFit: "cover",
    borderRadius: "16px",
    zIndex: "9999",
    pointerEvents: "none",
    boxShadow: "0 20px 60px rgba(225,6,0,.45)",
    border: "2px solid #e10600",
  } satisfies Partial<CSSStyleDeclaration>);
  document.body.appendChild(clone);

  const anim = clone.animate(
    [
      { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
      {
        offset: 0.45,
        transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 120}px) scale(0.55) rotate(-8deg)`,
        opacity: 1,
      },
      {
        transform: `translate(${dx}px, ${dy}px) scale(0.08) rotate(12deg)`,
        opacity: 0.6,
        borderRadius: "50%",
      },
    ],
    { duration: 850, easing: "cubic-bezier(.55,0,.4,1)", fill: "forwards" },
  );
  anim.onfinish = () => clone.remove();
  anim.oncancel = () => clone.remove();
}
