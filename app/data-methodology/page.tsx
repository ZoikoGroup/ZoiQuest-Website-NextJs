import type { Metadata } from "next";
import {
  Cta,
  EvidencePrinciples,
  Faq,
  Hero,
  InShort,
  MetricDefinition,
  MissingnessKey,
  ObservationScope,
  PlainLimits,
  PublicPrivateBoundary,
  QualityUncertainty,
  ReadingStatement,
  RelatedPages,
  SixStepMethod,
  SourceFamilies,
  SourceSpecificNotes,
  TraceCard,
  VersionHistory,
} from "@/components/data-methodology";

export const metadata: Metadata = {
  title: "Data Methodology | ZoiQuest",
  description:
    "Understand what an observed signal means, where it comes from, what was measured, when and where, how it was transformed, and what cannot be concluded.",
};

export default function DataMethodologyPage() {
  return (
    <>
      <Hero />
      <InShort />
      <EvidencePrinciples />
      <SixStepMethod />
      <SourceFamilies />
      <ObservationScope />
      <MetricDefinition />
      <QualityUncertainty />
      <ReadingStatement />
      <SourceSpecificNotes />
      <MissingnessKey />
      <TraceCard />
      <PublicPrivateBoundary />
      <VersionHistory />
      <PlainLimits />
      <Faq />
      <RelatedPages />
      <Cta />
    </>
  );
}
