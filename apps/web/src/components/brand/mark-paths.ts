/** Geometry of the GASB mark (viewBox 0 0 530 721), rebuilt from the original artwork. */
export const MARK_VIEWBOX = "0 0 530 721";
const P = 110.33;
export const markStripes = [0, 1, 2, 3].map(
  (i) => `M101 ${(112.5 + P * i).toFixed(2)} 429 ${(191.5 + P * i).toFixed(2)} 429 ${(276.5 + P * i).toFixed(2)} 101 ${(197.5 + P * i).toFixed(2)}Z`,
);
export const markTop = "M101 88 266 43 266 127Z";
export const markBottom = "M266 590 429 633 266 674Z";
export const markFrame = { x: 8.5, y: 8.5, width: 513, height: 704, rx: 23.5, strokeWidth: 17 };
/** slope of the bands: (191.5 - 112.5) / (429 - 101) ≈ tan(13.5°) */
export const BAND_SLOPE = 79 / 328;
