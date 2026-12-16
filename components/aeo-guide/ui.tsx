// Same typography, intro blocks and line-break helpers as SEO fundamentals.
export {
  BODY,
  BODY_DARK,
  CONTAINER,
  CardLines,
  CenteredIntro,
  Eyebrow,
  H2,
  H2_DARK,
  Lines,
  SplitIntro,
} from "@/components/seo-fundamentals/ui";

/** Topics in reading order; used by the hero's "Jump to a topic" menu. */
export const TOPICS = [
  { id: "what-aeo-means", label: "What AEO means" },
  { id: "types-of-answers", label: "Types of answers" },
  { id: "how-answers-form", label: "How answers form" },
  { id: "source-evidence", label: "Source evidence" },
  { id: "writing-answers", label: "Writing good answers" },
  { id: "technical-basics", label: "Technical basics" },
  { id: "myths", label: "Myths" },
  { id: "comparing-providers", label: "Comparing providers" },
  { id: "measuring", label: "Measuring" },
  { id: "self-check", label: "Quick self-check" },
  { id: "next-steps", label: "Next steps" },
] as const;
