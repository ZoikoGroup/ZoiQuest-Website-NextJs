import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const ServerIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.5" y="4" width="17" height="7" rx="2" />
    <rect x="3.5" y="13" width="17" height="7" rx="2" />
    <path d="M7 7.5h.01M7 16.5h.01" />
  </Svg>
);

export const PointerClickIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m10 10 10 3.5-4.5 1.5-1.5 4.5Z" />
    <path d="M7 3.5 7.6 6M3.5 7l2.5.6M12.5 4.5 11 6.5M4.5 12.5 6.5 11" />
  </Svg>
);

export const ReferralIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m15 5 5 5-5 5" />
    <path d="M20 10h-9a6 6 0 0 0-6 6v3" />
  </Svg>
);

export const UserSearchIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="10" cy="8" r="4" />
    <path d="M3 20a7 7 0 0 1 9.5-6.5" />
    <circle cx="17.5" cy="17" r="2.5" />
    <path d="m21 20.5-1.7-1.7" />
  </Svg>
);

export const BotIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="8" width="16" height="11" rx="3" />
    <path d="M12 8V4.5M10 4.5h4" />
    <path d="M9 13v1M15 13v1" />
    <path d="M2 13v2M22 13v2" />
  </Svg>
);

export const FileTextIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
    <path d="M14 3v5h5" />
    <path d="M9 13h6M9 17h6M9 9h1" />
  </Svg>
);

export const ClockAlertIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20.5 12A8.5 8.5 0 1 0 12 20.5" />
    <path d="M12 7v5l2.5 1.5" />
    <path d="M19 15.5v3M19 21h.01" />
  </Svg>
);

export const SquareXIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="m9 9 6 6M15 9l-6 6" />
  </Svg>
);

export const KeyIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="8" cy="15" r="4.5" />
    <path d="m11.2 11.8 8.8-8.8" />
    <path d="m17 6 2.5 2.5M14.5 8.5 16.5 10.5" />
  </Svg>
);

export const ScissorsIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
  </Svg>
);

export const XCircleIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m9 9 6 6M15 9l-6 6" />
  </Svg>
);
