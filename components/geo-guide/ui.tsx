// Same typography, intro blocks and line-break helpers as the AEO guide.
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
} from "@/components/aeo-guide/ui";

/** Topics in reading order; used by the hero's "Jump to a topic" menu. */
export const TOPICS = [
  { id: "what-geo-means", label: "What GEO means" },
  { id: "how-ai-finds-answers", label: "How AI finds answers" },
  { id: "seo-aeo-geo", label: "SEO vs AEO vs GEO" },
  { id: "better-sources", label: "Better sources" },
  { id: "access-control", label: "Access & control" },
  { id: "provider-guidance", label: "Provider guidance" },
  { id: "reading-research", label: "Reading research" },
  { id: "measuring", label: "Measuring" },
  { id: "unsafe-shortcuts", label: "Unsafe shortcuts" },
  { id: "publishing-well", label: "Publishing well" },
  { id: "next-steps", label: "Next steps" },
] as const;
