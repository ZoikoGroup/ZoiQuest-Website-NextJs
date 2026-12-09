import type { Metadata } from "next";
import {
  Accessibility,
  Cta,
  Faq,
  Hero,
  HonestDefault,
  IntentClasses,
  Limits,
  Method,
  ObservedNotModeled,
  Qualifiers,
  RelativeIndex,
  Responsibly,
  SeasonalityNotGrowth,
  SignalFamilies,
  SignalNotHeadcount,
  TrendContext,
} from "@/components/understand-audience-demand";

export const metadata: Metadata = {
  title: "Understand Audience Demand | ZoiQuest Search Intelligence",
  description:
    "Understand how interest changes across search and AI — search interest, owned-property queries, AI questions and permissioned research, each measuring a different part of the picture.",
};

export default function UnderstandAudienceDemandPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Interest is a signal, not a headcount */}
      <SignalNotHeadcount />
      {/* Section 3 — Define, qualify, compare, review, plan */}
      <Method />
      {/* Section 4 — Four windows on demand, never interchangeable */}
      <SignalFamilies />
      {/* Section 5 — A relative index is not a search count */}
      <RelativeIndex />
      {/* Section 6 — Intent kept distinct */}
      <IntentClasses />
      {/* Section 7 — Observed is not the same as modeled */}
      <ObservedNotModeled />
      {/* Section 8 — Each source sees a different slice. */}
      <HonestDefault />
      {/* Section 9 — The qualifiers behind each number */}
      <Qualifiers />
      {/* Section 10 — What a trend needs to be read honestly */}
      <TrendContext />
      {/* Section 11 — What demand signals can't tell you */}
      <Limits />
      {/* Section 12 — Honest states, fair encoding, real consent */}
      <Responsibly />
      {/* Section 13 — Seasonality is not growth */}
      <SeasonalityNotGrowth />
      {/* Section 14 — Trends that don't depend on color */}
      <Accessibility />
      {/* Section 15 — Understand audience demand — FAQ */}
      <Faq />
      {/* Section 16 — See how audience demand is being approached */}
      <Cta />
    </div>
  );
}
