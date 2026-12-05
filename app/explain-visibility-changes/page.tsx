import type { Metadata } from "next";
import {
  Calendar,
  Caution,
  ConfidenceStack,
  Cta,
  Faq,
  Handout,
  Hero,
  Hypotheses,
  Kanban,
  ReadingResult,
  RelatedUseCases,
  Terms,
  Units,
  Unknown,
} from "@/components/explain-visibility-changes";

export const metadata: Metadata = {
  title: "Explain Visibility Changes | ZoiQuest Search Intelligence",
  description:
    "Trace an observed search or AI-discovery shift to its source, methodology and possible explanations.",
};

export default function ExplainVisibilityChangesPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 02 — HERO */}
      <Hero />
      {/* Section 03 — TERMS */}
      <Terms />
      {/* Section 04 — UNITS */}
      <Units />
      {/* Section 05 — CALENDAR */}
      <Calendar />
      {/* Section 06 — READING THE RESULT */}
      <ReadingResult />
      {/* Section 07 — CAUTION */}
      <Caution />
      {/* Section 08 — HYPOTHESES */}
      <Hypotheses />
      {/* Section 09 — CONFIDENCE + STACK */}
      <ConfidenceStack />
      {/* Section 10 — KANBAN */}
      <Kanban />
      {/* Section 11 — UNKNOWN */}
      <Unknown />
      {/* Section 12 — HANDOUT */}
      <Handout />
      {/* Section 14 — FAQ */}
      <Faq />
      {/* Section 14 — RELATED */}
      <RelatedUseCases />
      {/* Section 16 — CTA */}
      <Cta />
    </div>
  );
}
