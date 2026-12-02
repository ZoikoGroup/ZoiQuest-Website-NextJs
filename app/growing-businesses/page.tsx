import type { Metadata } from "next";
import {
  Audience,
  Cta,
  EvidenceBanner,
  EvidenceOverHype,
  Faq,
  FocusBeatsFirehose,
  Glossary,
  GrowWhenReady,
  Hero,
  LearnAsYouGo,
  QuestionsAnswered,
  RealisticPath,
  StartHere,
  WherePeopleFindYou,
} from "@/components/growing-businesses";

export const metadata: Metadata = {
  title: "Growing Businesses | ZoiQuest Search Intelligence",
  description:
    "Practical search & AI discovery for growing businesses. Explore what customers may search for, where discoverability signals come from, and how to choose a realistic priority — with evidence and context, not hype.",
};

export default function GrowingBusinessesPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Start with one business question */}
      <StartHere />
      {/* Section 3 — Three places customers discover you */}
      <WherePeopleFindYou />
      {/* Section 4 — From a question to one priority */}
      <RealisticPath />
      {/* Section 5 — The questions owners actually ask */}
      <QuestionsAnswered />
      {/* Section 6 — Evidence over hype — especially for small teams */}
      <EvidenceOverHype />
      {/* Section 7 — The words, without the jargon */}
      <Glossary />
      {/* Section 8 — Focus beats a firehose of metrics */}
      <FocusBeatsFirehose />
      {/* Section 9 — Learn as you go */}
      <LearnAsYouGo />
      {/* Section 10 — Grow when you're ready — not before */}
      <GrowWhenReady />
      {/* Section 11 — Small teams, real jobs */}
      <Audience />
      {/* Section 12 — One honest next step beats ten empty promises */}
      <EvidenceBanner />
      {/* Section 13 — Growing businesses FAQ */}
      <Faq />
      {/* Section 14 — Ready to find your clearer next step? */}
      <Cta />
    </div>
  );
}
