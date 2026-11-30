import type { Metadata } from "next";
import {
  Actions,
  Audience,
  Capabilities,
  Cta,
  EvidenceBanner,
  EvidenceChain,
  Faq,
  FirstPrinciple,
  HelpsAnswer,
  Hero,
  HowItWorks,
  Independent,
  Prioritization,
  Signals,
  SuggestionAnatomy,
} from "@/components/content-opportunities";

export const metadata: Metadata = {
  title: "Content Opportunities | ZoiQuest Content & Operations",
  description:
    "Plan content with evidence. Bring search intent, AI-answer context and your existing content signals together to evaluate real content gaps — and prioritize what to do next.",
};

export default function ContentOpportunitiesPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Four actions — not just "make more content" */}
      <Actions />
      {/* Section 3 — An opportunity is a hypothesis, not an article */}
      <FirstPrinciple />
      {/* Section 4 — Where should content go next? */}
      <HelpsAnswer />
      {/* Section 5 — From an observed question to a reviewed brief */}
      <EvidenceChain />
      {/* Section 6 — Three signals, kept distinct */}
      <Signals />
      {/* Section 7 — Ranked by evidence — not a black-box score */}
      <Prioritization />
      {/* Section 8 — Observe, cluster, hypothesize, prioritize, review */}
      <HowItWorks />
      {/* Section 9 — What each suggestion carries */}
      <SuggestionAnatomy />
      {/* Section 10 — Opportunities is not a content generator */}
      <Capabilities />
      {/* Section 11 — An opportunity you can defend beats a draft you can't */}
      <EvidenceBanner />
      {/* Section 12 — One capability, different jobs */}
      <Audience />
      {/* Section 13 — Plan here. Publish separately. */}
      <Independent />
      {/* Section 14 — Content opportunities FAQ */}
      <Faq />
      {/* Section 15 — Ready to plan content with evidence? */}
      <Cta />
    </div>
  );
}
