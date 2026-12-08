import type { Metadata } from "next";
import {
  Cta,
  DecisionTaxonomy,
  EvidenceConditions,
  EvidenceOverScores,
  Faq,
  Hero,
  HonestDefault,
  HumanApproval,
  Inputs,
  Limits,
  MeasureHonestly,
  Method,
  Provenance,
  RefreshOrCreate,
  TheTask,
} from "@/components/prioritize-content";

export const metadata: Metadata = {
  title: "Prioritize Content | ZoiQuest Search Intelligence",
  description:
    "Review intent, existing coverage, source quality and likely impact before choosing what to work on — content decisions grounded in evidence a person can inspect, never an opaque score.",
};

export default function PrioritizeContentPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — More to make than time to make it */}
      <TheTask />
      {/* Section 3 — Five outcome classes — no forced score */}
      <DecisionTaxonomy />
      {/* Section 4 — Identify, review, verify, decide, approve */}
      <Method />
      {/* Section 5 — Why there's no magic priority number */}
      <EvidenceOverScores />
      {/* Section 6 — The inputs a decision rests on */}
      <Inputs />
      {/* Section 7 — Evidence conditions, stated plainly */}
      <EvidenceConditions />
      {/* Section 8 — When the evidence can't support a call, we hold it */}
      <HonestDefault />
      {/* Section 9 — Human approval is the last step */}
      <HumanApproval />
      {/* Section 10 — How you'd measure it honestly */}
      <MeasureHonestly />
      {/* Section 11 — Refresh, or create something new? */}
      <RefreshOrCreate />
      {/* Section 12 — What this can — and can't — tell you */}
      <Limits />
      {/* Section 13 — Every decision keeps its trail */}
      <Provenance />
      {/* Section 14 — Prioritize content — FAQ */}
      <Faq />
      {/* Section 15 — See how content prioritization is being designed */}
      <Cta />
    </div>
  );
}
