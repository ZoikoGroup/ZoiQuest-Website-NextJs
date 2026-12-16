import type { Metadata } from "next";
import {
  AccessibleCharts,
  CitingResearch,
  Faq,
  Hero,
  HowPublished,
  InsideStudyPage,
  PublishedStudies,
  RelatedResearch,
  ResearchAgenda,
  ResearchStandard,
  StudyElements,
  StudyStatus,
  WhatOpensWhen,
  WhoItsFor,
} from "@/components/research-benchmarks";

export const metadata: Metadata = {
  title: "Research Benchmarks | ZoiQuest",
  description:
    "Studies on search and AI visibility, published only with their full method: the question, who was sampled, the denominator, the time window, the limits and the uncertainty.",
};

export default function ResearchBenchmarksPage() {
  return (
    <main className="w-full overflow-x-clip">
      <Hero />
      <PublishedStudies />
      <WhoItsFor />
      <StudyElements />
      <StudyStatus />
      <ResearchAgenda />
      <InsideStudyPage />
      <AccessibleCharts />
      <ResearchStandard />
      <WhatOpensWhen />
      <HowPublished />
      <CitingResearch />
      <RelatedResearch />
      <Faq />
    </main>
  );
}
