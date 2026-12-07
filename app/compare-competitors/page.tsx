import type { Metadata } from "next";
import {
  Audience,
  BeyondScoreboard,
  CohortSelection,
  ComparisonQuestions,
  Cta,
  EvidenceBanner,
  Faq,
  Hero,
  MustMatch,
  ObservationsNotEstimates,
  Scenarios,
  Signals,
  TheTask,
  Toolkit,
  Workflow,
} from "@/components/compare-competitors";

export const metadata: Metadata = {
  title: "Compare Competitors | ZoiQuest Search Intelligence",
  description:
    "Compare competitors on equal terms. Reveal real differences between relevant peers — with market context, clear measurement definitions and visible limitations.",
};

export default function CompareCompetitorsPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Start with a fair peer set */}
      <TheTask />
      {/* Section 3 — Signals that are not interchangeable */}
      <Signals />
      {/* Section 4 — A cohort is a selection, not a scoreboard */}
      <CohortSelection />
      {/* Section 5 — The questions a comparison raises */}
      <ComparisonQuestions />
      {/* Section 6 — Scope, select, align, compare, interpret */}
      <Workflow />
      {/* Section 7 — What must match before a comparison holds */}
      <MustMatch />
      {/* Section 8 — Observations are not estimates */}
      <ObservationsNotEstimates />
      {/* Section 9 — Beyond the scoreboard */}
      <BeyondScoreboard />
      {/* Section 10 — Scenarios teams run into */}
      <Scenarios />
      {/* Section 11 — The capabilities behind this use case */}
      <Toolkit />
      {/* Section 12 — The people running the comparison */}
      <Audience />
      {/* Section 13 — A fair comparison beats a flattering one. */}
      <EvidenceBanner />
      {/* Section 14 — Compare competitors FAQ */}
      <Faq />
      {/* Section 15 — Ready to compare fairly? */}
      <Cta />
    </div>
  );
}
