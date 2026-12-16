import type { Metadata } from "next";
import {
  Accessibility,
  CrawlingIndexing,
  Faq,
  HelpfulContent,
  Hero,
  HowSearchWorks,
  MeasuringResults,
  NextSteps,
  SearchAppearance,
  SelfCheck,
  Sources,
  TitlesHeadings,
  WhatSeoMeans,
  WhoItsFor,
} from "@/components/seo-fundamentals";

export const metadata: Metadata = {
  title: "SEO Fundamentals | ZoiQuest",
  description:
    "A plain-English guide to how search really works: what SEO means, how pages are discovered, crawled and indexed, how to write helpful content, and how to measure results without shortcuts or promises.",
};

export default function SeoFundamentalsPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Hero — SEO fundamentals. How search really works. */}
      <Hero />
      {/* Who it's for — Written for anyone who publishes on the web */}
      <WhoItsFor />
      {/* 01 — Unpaid results, earned by being useful */}
      <WhatSeoMeans />
      {/* 02 — Six stages, and any can stop a page */}
      <HowSearchWorks />
      {/* 03 — Write for people first */}
      <HelpfulContent />
      {/* 04 — Say clearly what the page is about */}
      <TitlesHeadings />
      {/* 05 — Accessible pages are easier to understand */}
      <Accessibility />
      {/* 06 — Four signals people often mix up */}
      <CrawlingIndexing />
      {/* 07 — You can influence it, not control it */}
      <SearchAppearance />
      {/* 08 — Use the search engine's own tools */}
      <MeasuringResults />
      {/* Quick self-check — Eight basics to check on your own site */}
      <SelfCheck />
      {/* Sources — Where this guide comes from */}
      <Sources />
      {/* 10 — Where to go from here */}
      <NextSteps />
      {/* FAQ — Frequently asked */}
      <Faq />
    </div>
  );
}
