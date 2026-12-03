import type { Metadata } from "next";
import {
  ActResponsibly,
  Audience,
  Challenge,
  Context,
  Cta,
  EvidenceBanner,
  Faq,
  Hero,
  Influence,
  Lifecycle,
  Questions,
  Reputation,
  ThreeThings,
} from "@/components/ai-answer-discoverability";

export const metadata: Metadata = {
  title: "AI Answer Discoverability | ZoiQuest Search Intelligence",
  description:
    "Understand where your brand appears in AI-generated answers. Explore mentions, citations, context and source evidence — while keeping collection scope and limitations in view.",
};

export default function AiAnswerDiscoverabilityPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — A new discovery surface you can't see or control */}
      <Challenge />
      {/* Section 3 — Mention, citation, evidence */}
      <ThreeThings />
      {/* Section 4 — What you can shape — and what you can't */}
      <Influence />
      {/* Section 5 — The questions AI discovery raises */}
      <Questions />
      {/* Section 6 — What frames every observation */}
      <Context />
      {/* Section 7 — Sample, normalize, classify, review, decide */}
      <Lifecycle />
      {/* Section 8 — When an AI answer gets you wrong */}
      <Reputation />
      {/* Section 9 — Evidence-based changes, not hacks */}
      <ActResponsibly />
      {/* Section 10 — The people facing AI discovery */}
      <Audience />
      {/* Section 11 — You can't control the answer. You can earn the evidence. */}
      <EvidenceBanner />
      {/* Section 12 — AI answer discoverability FAQ */}
      <Faq />
      {/* Section 13 — Ready to approach AI answers with evidence? */}
      <Cta />
    </div>
  );
}
