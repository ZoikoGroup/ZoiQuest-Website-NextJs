import type { Metadata } from "next";
import {
  Audience,
  ConnectedEvidence,
  Cta,
  DisciplinesNotGuarantees,
  EvidenceBanner,
  Faq,
  Hero,
  PractitionerJobs,
  QuestionsToDo,
  ResearchQuestions,
  TechnicalOrContent,
  ToolkitGrid,
  TopicIntentPageFit,
  WhatWeWontClaim,
  WorkflowLoop,
} from "@/components/seo-content-teams";

export const metadata: Metadata = {
  title: "SEO & Content Teams | ZoiQuest Search Intelligence",
  description:
    "Connect keyword intent, search performance, technical findings and AI-answer context to identify what deserves review next.",
};

export default function SeoContentTeamsPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Hero */}
      <Hero />
      {/* Section 1 — Research the questions people are trying to answer */}
      <ResearchQuestions />
      {/* Section 2 — Four jobs, one evidence base */}
      <PractitionerJobs />
      {/* Section 3 — Four kinds of evidence, connected */}
      <ConnectedEvidence />
      {/* Section 4 — The questions on your to-do list */}
      <QuestionsToDo />
      {/* Section 5 — From evidence to a brief you can hand off */}
      <WorkflowLoop />
      {/* Section 6 — Topic, intent and page fit then a human */}
      <TopicIntentPageFit />
      {/* Section 7 — Is it a content gap, or a technical one? */}
      <TechnicalOrContent />
      {/* Section 8 — SEO, AEO and GEO are disciplines not guarantees */}
      <DisciplinesNotGuarantees />
      {/* Section 9 — The capabilities behind the workflow */}
      <ToolkitGrid />
      {/* Section 10 — The people doing the work */}
      <Audience />
      {/* Section 11 — What we won't claim */}
      <WhatWeWontClaim />
      {/* Section 13 — Know what to work on — and why. */}
      <EvidenceBanner />
      {/* Section 14 — For SEO & content teams — FAQ */}
      <Faq />
      {/* Section 16 — Ready to brief the right work? */}
      <Cta />
    </div>
  );
}
