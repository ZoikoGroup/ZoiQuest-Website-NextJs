import type { Metadata } from "next";
import {
  AssessedSteps,
  ComparingFairly,
  CorrectionsProcess,
  Cta,
  EvidenceOverBadge,
  Faq,
  Hero,
  HonestBoundaries,
  HonestDefaultBanner,
  LimitationKinds,
  LimitRefusals,
  MeasurementCardAnatomy,
  QualityContextBento,
  QualityDimensions,
  ReadableUncertainty,
  WhyLimits,
} from "@/components/quality-limitations";

export const metadata: Metadata = {
  title: "Quality & Limitations | ZoiQuest",
  description:
    "Data quality describes whether a specific observation is usable for a stated purpose — given its source, method, scope, age and limitations.",
};

export default function QualityLimitationsPage() {
  return (
    <>
      <Hero />
      <WhyLimits />
      <AssessedSteps />
      <QualityDimensions />
      <QualityContextBento />
      <EvidenceOverBadge />
      <MeasurementCardAnatomy />
      <HonestDefaultBanner />
      <ComparingFairly />
      <LimitationKinds />
      <HonestBoundaries />
      <CorrectionsProcess />
      <LimitRefusals />
      <ReadableUncertainty />
      <Faq />
      <Cta />
    </>
  );
}
