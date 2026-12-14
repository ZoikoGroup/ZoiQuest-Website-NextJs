import { Fragment, type ReactNode } from "react";
import { Reveal, SplitText } from "@/components/home";

export { CONTAINER } from "@/components/rank-tracking/ui";

// On desktop each heading line stays on one line, so headings keep the exact
// line breaks of the design (the copy is split via SplitText `lines`).
const H2_BASE =
  "text-3xl font-bold leading-[1.12] tracking-[-0.03em] sm:text-5xl sm:leading-[53.76px] lg:whitespace-nowrap";
export const H2 = `${H2_BASE} text-[#0C2E30]`;
export const H2_DARK = `${H2_BASE} text-white`;

const BODY_BASE =
  "text-[15px] leading-[25px] min-[1400px]:text-[17px] min-[1400px]:leading-[28px]";
export const BODY = `${BODY_BASE} text-[#51696B]`;
export const BODY_DARK = `${BODY_BASE} text-[#B9CFD0]`;

/**
 * Renders copy with the design's exact line breaks on desktop (≥1400px).
 * Below that the text wraps naturally, so narrow screens never get orphans.
 */
export function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <>
              {" "}
              <br className="hidden min-[1400px]:inline" />
            </>
          )}
          <span className="min-[1400px]:whitespace-nowrap">{line}</span>
        </Fragment>
      ))}
    </>
  );
}

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={`text-[14px] font-bold leading-[19.12px] ${
        tone === "dark" ? "text-[#00C8B8]" : "text-[#0A6B66]"
      }`}
    >
      / {children}
    </p>
  );
}

/** Centered eyebrow + heading + optional lead paragraph. */
export function CenteredIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex flex-col items-center text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitText as="h2" text={title} className={`mt-[15px] ${H2}`} />
        {lead && (
          <p className={`mt-4 max-w-[700px] min-[1400px]:max-w-none ${BODY}`}>
            {lead}
          </p>
        )}
      </div>
    </Reveal>
  );
}

/** Heading on the left, supporting copy on the right (stacks on mobile). */
export function SplitIntro({
  eyebrow,
  lines,
  lead,
  tone = "light",
}: {
  eyebrow: string;
  lines: string[];
  lead: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Reveal>
      {/* Heading keeps its natural width; the lead takes what's left
          (side by side only once there's room for both). */}
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between xl:gap-12">
        <div className="shrink-0">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          <SplitText
            as="h2"
            lines={lines}
            className={`mt-[15px] ${dark ? H2_DARK : H2}`}
          />
        </div>
        <p
          className={`${dark ? BODY_DARK : BODY} max-w-[640px] xl:min-w-0 xl:max-w-[538px] xl:flex-1 xl:pb-2`}
        >
          {lead}
        </p>
      </div>
    </Reveal>
  );
}

/** Small rounded tile that holds a line icon. */
export function IconTile({
  children,
  className = "size-12",
  dark = false,
}: {
  children: ReactNode;
  /** Sizing classes; defaults to size-12. */
  className?: string;
  dark?: boolean;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-[12px] ${
        dark ? "bg-white/10 text-[#00C8B8]" : "bg-[#E1F3F1] text-[#0A6B66]"
      } ${className}`}
    >
      {children}
    </span>
  );
}
