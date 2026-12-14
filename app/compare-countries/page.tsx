import type { Metadata } from "next";
import {
  ButterflySpecimen,
  ComparisonConsole,
  CoverageGrid,
  Cta,
  DoDont,
  FailureStates,
  Faq,
  GateFork,
  Glossary,
  Hero,
  MetricFamilies,
  RelatedResearch,
  WhyDifferent,
} from "@/components/compare-countries";

export const metadata: Metadata = {
  title: "Compare Countries | ZoiQuest",
  description:
    "Learn how eligible search and AI-discovery signals can differ across markets with matched sources, periods, languages and clear coverage disclosure.",
};

export default function CompareCountriesPage() {
  return (
    <>
      <Hero />
      <Glossary />
      <ComparisonConsole />
      <GateFork />
      <MetricFamilies />
      <ButterflySpecimen />
      <WhyDifferent />
      <CoverageGrid />
      <FailureStates />
      <DoDont />
      <Faq />
      <RelatedResearch />
      <Cta />
    </>
  );
}
