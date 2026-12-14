import type { SVGProps } from "react";
import { Svg } from "@/components/prioritize-content/icons";

type IconProps = SVGProps<SVGSVGElement>;

export const NodesIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="6" cy="6" r="2.5" />
    <circle cx="18" cy="12" r="2.5" />
    <circle cx="8" cy="18" r="2.5" />
    <path d="M8.3 7.2 15.7 11M15.8 13.2l-5.6 3.7M6.5 8.5l1 7" />
  </Svg>
);

export const ShieldCheckIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6Z" />
    <path d="m9 12 2 2 4-4" />
  </Svg>
);

export const LinkIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10 13.5a4.5 4.5 0 0 0 6.4.5l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.7 1.7" />
    <path d="M14 10.5a4.5 4.5 0 0 0-6.4-.5l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.7-1.7" />
  </Svg>
);

export const UnlinkIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m18.8 13.2 1.4-1.4a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4" />
    <path d="m5.2 10.8-1.4 1.4a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4" />
    <path d="M8 2v3M2 8h3M16 22v-3M22 16h-3" />
  </Svg>
);

export const SignpostIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3v18M9 21h6" />
    <path d="M5 5h12l2.5 2.5L17 10H5Z" />
  </Svg>
);

export const BreadcrumbIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="6" cy="17" r="2.5" />
    <circle cx="18" cy="7" r="2.5" />
    <path d="M8.5 17H16a2.5 2.5 0 0 0 0-5H8a2.5 2.5 0 0 1 0-5h7.5" />
  </Svg>
);

export const ListChecksIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m3 6 1.5 1.5L7.5 4.5M3 13l1.5 1.5 3-3" />
    <path d="M11 6h10M11 13h10M11 19h10" />
  </Svg>
);

export const SplitIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M16 3h5v5M8 3H3v5" />
    <path d="M12 21v-8.3a4 4 0 0 0-1.2-2.9L3 3M21 3l-6.2 6.2" />
  </Svg>
);

export const AnchorIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="5" r="2.5" />
    <path d="M12 7.5V21M8 11h8" />
    <path d="M4.5 13.5a7.5 7.5 0 0 0 15 0" />
  </Svg>
);

export const EyeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </Svg>
);

export const RotateCcwIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
    <path d="M3 3v5h5" />
  </Svg>
);

export const AccessibilityIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="16" cy="4" r="1.5" />
    <path d="m18 19 1-7-6 1" />
    <path d="m5 8 3-3 5.5 3-2.4 3.5" />
    <path d="M4.2 14.5a5 5 0 0 0 6.9 5.2M13.8 17.5a5 5 0 0 0-1.5-4.1" />
  </Svg>
);

export const KeyboardIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
    <path d="M6.5 9.5h.01M10 9.5h.01M14 9.5h.01M17.5 9.5h.01M6.5 12.5h.01M17.5 12.5h.01M8 15.5h8" />
  </Svg>
);

export const TapIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m9 9 5 12 1.8-5.2L21 14Z" />
    <path d="M7.2 2.2 8 5.1M5.1 8 2.2 7.2M14 4.1 12 6.2M6.2 12l-2.1 2" />
  </Svg>
);
