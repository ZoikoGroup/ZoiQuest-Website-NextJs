import { Fragment, type ReactNode } from "react";
import { Reveal, SplitText } from "@/components/home";
import { BODY, Eyebrow, H2 } from "@/components/agent-safety/ui";

// Shared typography and intro blocks: same tokens as the agent-safety page.
export {
  BODY,
  BODY_DARK,
  CONTAINER,
  Eyebrow,
  H2,
  H2_DARK,
  Lines,
  SplitIntro,
} from "@/components/agent-safety/ui";

/**
 * Like `Lines`, but without nowrap: on desktop (≥1400px) it breaks exactly
 * where the design does, yet a line that's too long for a tight card still
 * wraps instead of overflowing. Use it for short copy inside cards.
 */
export function CardLines({ lines }: { lines: string[] }) {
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
          {line}
        </Fragment>
      ))}
    </>
  );
}

/**
 * Centered eyebrow + heading + optional lead. `title` may be an array to keep
 * the design's line breaks on desktop.
 */
export function CenteredIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string | string[];
  lead?: ReactNode;
}) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <Reveal>
      <div className="flex flex-col items-center text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitText as="h2" lines={lines} className={`mt-[15px] ${H2}`} />
        {lead && (
          <p className={`mt-4 max-w-[700px] min-[1400px]:max-w-none ${BODY}`}>
            {lead}
          </p>
        )}
      </div>
    </Reveal>
  );
}

/** Topics in reading order; used by the hero's "Jump to a topic" menu. */
export const TOPICS = [
  { id: "what-seo-means", label: "What SEO means" },
  { id: "how-search-works", label: "How search works" },
  { id: "helpful-content", label: "Helpful content" },
  { id: "titles-headings-links", label: "Titles, headings & links" },
  { id: "images-accessibility", label: "Images & accessibility" },
  { id: "crawling-indexing", label: "Crawling & indexing" },
  { id: "search-appearance", label: "Search appearance" },
  { id: "measuring-results", label: "Measuring results" },
  { id: "self-check", label: "Quick self-check" },
  { id: "next-steps", label: "Next steps" },
] as const;
