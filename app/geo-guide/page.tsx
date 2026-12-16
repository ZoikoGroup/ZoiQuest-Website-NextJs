import type { Metadata } from "next";
import {
  AccessControl,
  BetterSources,
  Comparison,
  Faq,
  Hero,
  HowAiFindsAnswers,
  Measuring,
  NextSteps,
  Providers,
  PublishingWell,
  ReadingResearch,
  Sources,
  UnsafeShortcuts,
  WhatGeoMeans,
  WhoItsFor,
} from "@/components/geo-guide";

export const metadata: Metadata = {
  title: "GEO Guide | ZoiQuest",
  description:
    "A plain-English guide to generative engine optimization: how AI systems find and cite sources, what publishers can and can't control, how to read GEO research, and which shortcuts to avoid.",
};

export default function GeoGuidePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Hero — GEO guide. Generative discovery, explained. */}
      <Hero />
      {/* Who it's for — For anyone publishing in an AI-shaped web */}
      <WhoItsFor />
      {/* 01 — A research term, not a platform program */}
      <WhatGeoMeans />
      {/* 02 — Many paths, few certainties */}
      <HowAiFindsAnswers />
      {/* 03 — Different focus, lots of overlap */}
      <Comparison />
      {/* 04 — Be the source worth citing */}
      <BetterSources />
      {/* 05 — Know what's in your hands */}
      <AccessControl />
      {/* 06 — Read each provider's own words */}
      <Providers />
      {/* 07 — Promising studies, careful reading */}
      <ReadingResearch />
      {/* 08 — A count only tells you what was counted */}
      <Measuring />
      {/* 09 — Tactics to avoid */}
      <UnsafeShortcuts />
      {/* 10 — Eight checks before you publish */}
      <PublishingWell />
      {/* Sources — Where this guide comes from */}
      <Sources />
      {/* Next steps — Keep learning */}
      <NextSteps />
      {/* FAQ — Frequently asked */}
      <Faq />
    </div>
  );
}
