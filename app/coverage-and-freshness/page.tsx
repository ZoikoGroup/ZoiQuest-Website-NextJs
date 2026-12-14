import type { Metadata } from "next";
import {
  ChangeNotes,
  ComparingMarkets,
  CoverageMeaning,
  Cta,
  DelayNotices,
  DirectorySpecimen,
  Faq,
  FindingScope,
  FreshnessGlossary,
  Hero,
  PlaceLanguage,
  PublicBoundary,
  RelatedPages,
  ShortAnswer,
  StatusVocabulary,
  UnknownRestricted,
} from "@/components/coverage-and-freshness";

export const metadata: Metadata = {
  title: "Coverage & Freshness | ZoiQuest",
  description:
    "Coverage varies by market, language and source. Review the published scope and update dates before relying on any visibility comparison.",
};

export default function CoverageAndFreshnessPage() {
  return (
    <>
      <Hero />
      <ShortAnswer />
      <CoverageMeaning />
      <StatusVocabulary />
      <PlaceLanguage />
      <FindingScope />
      <DirectorySpecimen />
      <FreshnessGlossary />
      <DelayNotices />
      <UnknownRestricted />
      <ComparingMarkets />
      <PublicBoundary />
      <ChangeNotes />
      <Faq />
      <RelatedPages />
      <Cta />
    </>
  );
}
