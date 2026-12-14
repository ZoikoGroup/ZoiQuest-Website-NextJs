import type { Metadata } from "next";
import {
  ComparisonEligibility,
  Cta,
  Faq,
  Governance,
  Hero,
  InterpretCarefully,
  MeasurementFamilies,
  MethodExample,
  MethodSteps,
  ObservationContract,
  OverlapTotal,
  PlainLanguage,
  ProvenanceRights,
  QualityStatus,
  RelatedDestinations,
} from "@/components/share-of-voice";

export const metadata: Metadata = {
  title: "Share of Voice | ZoiQuest Search Intelligence",
  description:
    "Understand your share of visibility, with the scope made clear. Relative presence within a defined set of search results or eligible AI-answer observations.",
};

export default function ShareOfVoicePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Relative presence, inside a defined set */}
      <PlainLanguage />
      {/* Section 3 — Search, AI mentions and AI citations are different things */}
      <MeasurementFamilies />
      {/* Section 4 — Five things to state before any share is read */}
      <ObservationContract />
      {/* Section 5 — Ten out of fifty, with the working shown */}
      <MethodExample />
      {/* Section 6 — Collect, qualify, count, interpret, recheck */}
      <MethodSteps />
      {/* Section 7 — Why a share can move without anything "happening" */}
      <InterpretCarefully />
      {/* Section 8 — Can these two views be compared? */}
      <ComparisonEligibility />
      {/* Section 9 — Not always, and that is correct */}
      <OverlapTotal />
      {/* Section 10 — Six states, and what "zero" really means */}
      <QualityStatus />
      {/* Section 11 — Where it came from, and what may be shown */}
      <ProvenanceRights />
      {/* Section 12 — Public explanation, private data kept private */}
      <Governance />
      {/* Section 13 — For developers & data teams — FAQ */}
      <Faq />
      {/* Section 14 — Keep exploring Market & Authority */}
      <RelatedDestinations />
      {/* Section 15 — Review the evidence. Refine the scope. Decide what deserves attention. */}
      <Cta />
    </div>
  );
}
