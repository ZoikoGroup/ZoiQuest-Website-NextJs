import type { Metadata } from "next";
import {
  Accessibility,
  Boundary,
  Cta,
  Distribution,
  EvidenceKinds,
  Faq,
  Hero,
  HonestDefault,
  ItemRules,
  LabelTaxonomy,
  Limits,
  MentionNotOpinion,
  NoSingleScore,
  ResearchPath,
  Responsibly,
  RightSubject,
  WhoseVoice,
} from "@/components/understand-brand-sentiment";

export const metadata: Metadata = {
  title: "Understand Brand Sentiment | ZoiQuest Search Intelligence",
  description:
    "See how brand mentions, expressed opinions and inferred sentiment differ — and why source coverage and context decide what a label can responsibly mean.",
};

export default function UnderstandBrandSentimentPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — A mention is not an opinion */}
      <MentionNotOpinion />
      {/* Section 3 — Define, qualify, classify, validate, act */}
      <ResearchPath />
      {/* Section 4 — Six labels — each one meaningful */}
      <LabelTaxonomy />
      {/* Section 5 — Why there's no single sentiment score */}
      <NoSingleScore />
      {/* Section 6 — Four kinds of evidence, kept apart */}
      <EvidenceKinds />
      {/* Section 7 — The rules every item carries */}
      <ItemRules />
      {/* Section 8 — Coverage is not reputation. */}
      <HonestDefault />
      {/* Section 9 — Show the distribution, with its limits */}
      <Distribution />
      {/* Section 10 — Whose voice is this, really? */}
      <WhoseVoice />
      {/* Section 11 — Making sure it's actually about you */}
      <RightSubject />
      {/* Section 12 — What sentiment can't tell you */}
      <Limits />
      {/* Section 13 — Privacy, fairness and human judgment */}
      <Responsibly />
      {/* Section 14 — ZoiQuest observes. Responding is a separate step. */}
      <Boundary />
      {/* Section 15 — Charts and labels that don't exclude */}
      <Accessibility />
      {/* Section 16 — Understand brand sentiment — FAQ */}
      <Faq />
      {/* Section 17 — See how brand sentiment is being approached */}
      <Cta />
    </div>
  );
}
