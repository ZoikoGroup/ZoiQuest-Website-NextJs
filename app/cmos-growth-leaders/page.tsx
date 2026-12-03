import type { Metadata } from "next";
import {
  Audience,
  BeforePlanning,
  BoardReady,
  Cta,
  EvidenceBanner,
  EvidenceNotRoi,
  ExecutiveQuestions,
  Faq,
  Hero,
  OneConnectedView,
  SignalToDecision,
  TimeToUnderstanding,
  WhatIsChanging,
} from "@/components/cmos-growth-leaders";

export const metadata: Metadata = {
  title: "CMOs & Growth Leaders | ZoiQuest Search Intelligence",
  description:
    "Connect search and AI-discovery context with market signals, source transparency and priorities your team can evaluate together.",
};

export default function CmosGrowthLeadersPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Hero */}
      <Hero />
      {/* Section 1 — What is changing across search and AI discovery? */}
      <WhatIsChanging />
      {/* Section 2 — Four questions a growth leader actually faces */}
      <ExecutiveQuestions />
      {/* Section 3 — Evidence for decisions — not audited ROI */}
      <EvidenceNotRoi />
      {/* Section 4 — Before the next planning meeting */}
      <BeforePlanning />
      {/* Section 5 — From a signal to a decision you can defend */}
      <SignalToDecision />
      {/* Section 6 — Explanations you can take to the board */}
      <BoardReady />
      {/* Section 7 — Shorten time-to-understanding — without hiding uncertainty */}
      <TimeToUnderstanding />
      {/* Section 8 — SEO, AEO and GEO — on one page for a leader */}
      <OneConnectedView />
      {/* Section 9 — The leadership table */}
      <Audience />
      {/* Section 12 — Decisions you can defend in any room. */}
      <EvidenceBanner />
      {/* Section 13 — For growth leaders — FAQ */}
      <Faq />
      {/* Section 16 — Ready to decide with evidence? */}
      <Cta />
    </div>
  );
}
