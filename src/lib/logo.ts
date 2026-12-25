/**
 * Smart Store logo mark: a white heart holding a red shopping bag, on a red square.
 * Traced from the original logo (public/brand/smart-store-logo-original.jpg): edges were measured
 * from its pixels, the bag sides and ring were fitted as straight lines and circles, and the
 * heart was smoothed from its traced outline.
 *
 * Coordinates use a 300 x 316 box. The red block is 300 x 286.1 (slightly wider than tall,
 * like the original), and the heart's grey tip pokes out below it.
 */
export const LOGO = {
  width: 300,
  height: 316,
  squareHeight: 286.1,
  red: "#f60100",
  gold: "#e1c24d",
  grey: "#b9b5b4",
  /** The grey rim on top of the heart is the heart itself, shifted up by this much. */
  rim: 6.8,
  /** Only the top of the shifted copy is shown (it would peek out beside the bag lower down). */
  rimClipHeight: 170,
  heart:
    "M292.7 182.8C293.2 179.7 295.3 169.8 295.5 164.5C295.8 159.1 295.1 155.6 294.2 150.8C293.2 145.9 291.7 139.8 290.1 135.3C288.6 130.8 286.8 127.4 284.8 124C282.9 120.6 282 118.7 278.3 114.9C274.7 111.1 267 104.3 263.1 101.2C259.2 98.1 258.3 97.9 254.9 96.4C251.6 94.8 248.4 93.2 242.9 91.8C237.5 90.5 229.7 88.7 222.3 88.2C214.8 87.8 206.7 88 198.2 89.2C189.8 90.3 176.1 94.2 171.7 95.2C167.2 94.2 153.5 90.3 145.1 89.1C136.7 88 128.5 87.8 121 88.2C113.6 88.7 106.6 90.1 100.4 91.9C94.3 93.7 89.5 95.8 84.2 99C78.8 102.3 72.2 107.9 68.4 111.4C64.5 114.9 63.5 117 61.3 120C59.2 123.1 57.5 125.4 55.6 130C53.7 134.6 51.2 141 49.9 147.5C48.7 154.1 47.8 162.3 48.2 169.4C48.5 176.4 50.1 182.8 52.1 189.9C54 197 56.1 203.7 60.1 212.1C64.1 220.5 71 232.5 76 240.2C81 247.8 85.1 252.5 90.1 258.2C95.1 263.9 99 268.5 106 274.5C113.1 280.5 123.5 288.6 132.2 294.2C140.8 299.9 151.5 305 158.2 308.2C164.9 311.3 170.1 312.3 172.5 313.1L156.1 286.1L159.5 282.2L225.3 255.3L272.2 210.4L291.2 189.6Z",
  fold: "M115.8 220.2L108.2 352.9L226.1 352.9L145.1 220.2Z",
  bag: "M215.1 128.4L342.5 218.3L342.5 352.9L196.8 352.9L115.8 220.2Q112.5 214.8 117.1 210.5L203.8 129.2Q209.1 124.2 215.1 128.4Z",
  ring: { cx: 156.9, cy: 165.1, r: 37.4, width: 11.3 },
} as const;

/** Standalone SVG markup (for OG images, favicons and downloads). `square` crops to the red block. */
export function logoSvg({ square = false }: { square?: boolean } = {}) {
  const { width, height, squareHeight, red, grey, rim, rimClipHeight, heart, fold, bag, ring } = LOGO;
  const viewBox = square ? `0 ${(squareHeight - width) / 2} ${width} ${width}` : `0 0 ${width} ${height}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"><defs><clipPath id="h"><path d="${heart}"/></clipPath><clipPath id="t"><rect y="-20" width="${width}" height="${rimClipHeight + 20}"/></clipPath></defs>${square ? `<rect y="${(squareHeight - width) / 2}" width="${width}" height="${width}" fill="${red}"/>` : ""}<rect width="${width}" height="${squareHeight}" fill="${red}"/><path d="${heart}" fill="${grey}" clip-path="url(#t)" transform="translate(0 -${rim})"/><g clip-path="url(#h)"><rect y="-20" width="${width}" height="${height + 40}" fill="#fff"/><path d="${fold}" fill="${grey}"/><circle cx="${ring.cx}" cy="${ring.cy}" r="${ring.r}" fill="none" stroke="${red}" stroke-width="${ring.width}"/><path d="${bag}" fill="${red}"/></g></svg>`;
}
