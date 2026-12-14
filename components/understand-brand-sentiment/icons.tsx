import type { SVGProps } from "react";
import { Svg } from "@/components/prioritize-content/icons";

type IconProps = SVGProps<SVGSVGElement>;

export const SmileIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 14a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
  </Svg>
);

export const FrownIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M15.5 16a4.5 4.5 0 0 0-7 0M9 9.5h.01M15 9.5h.01" />
  </Svg>
);

export const MehIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 15h7M9 9.5h.01M15 9.5h.01" />
  </Svg>
);

/** Circle with one half filled: "mixed". */
export const HalfCircleIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v10a5 5 0 0 0 0-10Z" />
  </Svg>
);

export const MessageCircleIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2.5 21.5Z" />
  </Svg>
);

export const QuoteIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3c0 4-2 6.5-5 7.5M14 7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v3c0 4-2 6.5-5 7.5" />
    <path d="M4 11h6M14 11h6" />
  </Svg>
);

export const BotIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="8" width="16" height="12" rx="2.5" />
    <path d="M12 8V4.5M9 4.5h6M2 14h2M20 14h2M9.5 13v1.5M14.5 13v1.5" />
  </Svg>
);

export const AtSignIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.9 7.9" />
  </Svg>
);

export const UsersIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
  </Svg>
);

export const EyeOffIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10.7 5.1A10 10 0 0 1 22 12s-.9 1.8-2.7 3.6M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18" />
  </Svg>
);

export const BarChartIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 3v18h18M8 17v-4M12 17V9M16 17v-6M20 17V7" />
  </Svg>
);
