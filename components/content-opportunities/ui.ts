/**
 * Section headings that keep the design's line breaks on desktop.
 * From `lg` up each line never wraps, and the size scales with the viewport
 * so it is exactly 48px at the 1440px design width (and never larger).
 * Below `lg` headings wrap naturally.
 */
const FIT =
  "lg:text-[length:min(48px,calc((100vw_-_256px)*0.0406))] lg:leading-[1.08] lg:[&>span]:whitespace-nowrap";

const BASE = "text-3xl font-bold leading-[1.1] tracking-[-0.018em] sm:text-5xl sm:leading-[51.84px]";

export const H2_FIT = `${BASE} text-[#0C2E30] ${FIT}`;
export const H2_FIT_DARK = `${BASE} text-white ${FIT}`;
