import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Two branches merging into one — "consolidate" overlapping pages. */
export const MergeIcon = (p: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    <circle cx="6" cy="6" r="2.5" />
    <circle cx="18" cy="18" r="2.5" />
    <path d="M6 8.5V14a4 4 0 0 0 4 4h5.5" />
    <path d="M18 15.5V10a4 4 0 0 0-4-4H8.5" />
  </svg>
);
