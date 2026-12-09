/**
 * Pure carousel math for the GSAP ScrollTrigger Trusted By partner strip.
 */

export function resolveCardStridePx(viewportWidth: number): {
  cardWidthPx: number;
  gapPx: number;
} {
  if (viewportWidth < 640) {
    return {cardWidthPx: 268, gapPx: 14};
  }
  if (viewportWidth < 1024) {
    return {cardWidthPx: 296, gapPx: 16};
  }
  return {cardWidthPx: 320, gapPx: 16};
}

/**
 * Ensures each half of the seamless marquee track is wider than the viewport
 * so GSAP's xPercent: -50 loop never exposes an empty trailing gap.
 */
export function computeTrackRepeatCount(
  itemCount: number,
  cardWidthPx: number,
  gapPx: number,
  minTrackWidthPx = 1600,
): number {
  if (itemCount <= 0 || cardWidthPx <= 0) {
    return 1;
  }
  const singleSetWidth = itemCount * (cardWidthPx + Math.max(0, gapPx));
  return Math.max(1, Math.ceil(minTrackWidthPx / singleSetWidth));
}

/**
 * Maps ScrollTrigger scroll velocity (px/s) into a clamped, smooth GSAP timeScale boost.
 * Always keeps forward motion >= baseScale and caps spikes so scrolling never feels erratic.
 */
export function computeScrollTimeScale(
  scrollVelocity: number,
  baseScale = 1,
  maxScale = 2.6,
): number {
  const safeBase = Number.isFinite(baseScale) && baseScale > 0 ? baseScale : 1;
  const safeMax = Number.isFinite(maxScale) && maxScale >= safeBase ? maxScale : safeBase;
  if (!Number.isFinite(scrollVelocity)) {
    return safeBase;
  }
  const boost = Math.abs(scrollVelocity) / 900;
  return Number(Math.min(safeMax, safeBase + boost).toFixed(2));
}
