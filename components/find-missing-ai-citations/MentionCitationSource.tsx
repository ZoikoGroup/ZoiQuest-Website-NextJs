import type { CSSProperties } from "react";

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

function MentionCardIcon({ className, style }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M7 8.5h3.5v4H7z" />
      <path d="M13 8.5h4" />
      <path d="M13 12.5h4" />
      <path d="M7 16h10" />
    </svg>
  );
}

function CitationCardIcon({ className, style }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M5.5 16.5h2.5a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2H6.5v4.5H10" />
      <path d="M14.5 16.5H17a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2h-1.5v4.5H19" />
    </svg>
  );
}

function SourceCardIcon({ className, style }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z" />
      <path d="M14 3.5v5h5" />
      <path d="M9 13h6" />
      <path d="M9 16.5h4.5" />
    </svg>
  );
}

const CONCEPTS = [
  {
    Icon: MentionCardIcon,
    title: "Mention",
    description: "Your brand named in the answer text.",
    footerLabel: "Here:",
    footerText: "present.",
    topBorderColor: "#00C8B8",
    iconColor: "#14A89B",
    labelColor: "#14A89B",
  },
  {
    Icon: CitationCardIcon,
    title: "Citation",
    description: "The attributed reference the answer links to.",
    footerLabel: "The gap:",
    footerText: "not you.",
    topBorderColor: "#165A5E",
    iconColor: "#14A89B",
    labelColor: "#14A89B",
  },
  {
    Icon: SourceCardIcon,
    title: "Source",
    description: "The document behind a citation, with its provenance.",
    footerLabel: "Check:",
    footerText: "is it yours?",
    topBorderColor: "#B7995B",
    iconColor: "#9A7A3B",
    labelColor: "#1B7A6E",
  },
];

/** Section 3 — Know what you're looking at (Mention, citation, source) */
export default function MentionCitationSource() {
  return (
    <section className="w-full bg-[#F4F8F8]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10 sm:py-16 lg:px-[100px] lg:py-[96px]">
        <p className="text-[11px] font-medium tracking-[0.02em] text-[#179C8B]">
          / Know what you&apos;re looking at
        </p>

        <h2 className="mt-2.5 text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#07282C] sm:text-[40px] lg:text-[46px] lg:leading-[52px]">
          Mention, citation, source — three different things
        </h2>

        <p className="mt-3 max-w-[650px] text-sm leading-[21px] text-[#5C7073] sm:text-[15px] sm:leading-[23px]">
          &ldquo;Missing citation&rdquo; only means something once these are
          distinct. The gap lives precisely between the first and the second.
        </p>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {CONCEPTS.map(
            ({
              Icon,
              title,
              description,
              footerLabel,
              footerText,
              topBorderColor,
              iconColor,
              labelColor,
            }) => (
              <div
                key={title}
                style={{ borderTopColor: topBorderColor }}
                className="flex flex-col justify-between rounded-[14px] border border-t-[3px] border-[#E4ECEC] bg-white px-6 pb-5 pt-6 shadow-[0_1px_2px_rgba(7,40,44,0.03)]"
              >
                <div>
                  <Icon className="size-[18px]" style={{ color: iconColor }} />
                  <h3 className="mt-4 text-[17px] font-semibold leading-[22px] tracking-[-0.015em] text-[#07282C]">
                    {title}
                  </h3>
                  <p className="mt-1.5 min-h-[38px] text-[13px] leading-[19px] text-[#5C7073]">
                    {description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EDF2F2] pt-3.5 text-[11px] leading-4 text-[#6B7E80]">
                  <span className="font-medium" style={{ color: labelColor }}>
                    {footerLabel}
                  </span>{" "}
                  <span>{footerText}</span>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
