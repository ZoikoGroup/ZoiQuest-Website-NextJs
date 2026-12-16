import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import {
  BriefingStandard,
  BriefingTopics,
  ChartsWithTables,
  DataGaps,
  FairComparisons,
  Faq,
  GoDeeper,
  Hero,
  HowToRead,
  InsideABriefing,
  KnowYourNumbers,
  LatestBriefings,
  WhatOpensWhen,
  WhoItsFor,
} from "@/components/market-briefings";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope-mb",
});

export const metadata: Metadata = {
  title: "Market Briefings | ZoiQuest",
  description:
    "Short briefings on search and AI trends by country, language and category, keeping observed data strictly separate from interpretation.",
};

export default function MarketBriefingsPage() {
  return (
    <div className={`${manrope.className} ${manrope.variable}`}>
      <Hero />
      <LatestBriefings />
      <WhoItsFor />
      <HowToRead />
      <KnowYourNumbers />
      <BriefingTopics />
      <InsideABriefing />
      <ChartsWithTables />
      <FairComparisons />
      <DataGaps />
      <BriefingStandard />
      <WhatOpensWhen />
      <GoDeeper />
      <Faq />
    </div>
  );
}
