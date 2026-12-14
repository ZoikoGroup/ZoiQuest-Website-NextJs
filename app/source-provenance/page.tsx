import type { Metadata } from "next";
import {
  AccessVsLicense,
  CardAnatomy,
  ChallengeCard,
  CitationVsOrigin,
  Cta,
  EvidenceBento,
  FactClasses,
  Faq,
  HandledResponsibly,
  Hero,
  HonestDefaultBanner,
  HowRecorded,
  ReadableByEveryone,
  SourceFamilies,
  ThreeEntities,
  TimeTracked,
  TrustPractice,
  WhyProvenance,
} from "@/components/source-provenance";

export const metadata: Metadata = {
  title: "Source Provenance | ZoiQuest",
  description:
    "Provenance describes the permitted source family, the time and scope of an observation, the processing it went through, and how a public statement relates to that evidence.",
};

export default function SourceProvenancePage() {
  return (
    <>
      <Hero />
      <WhyProvenance />
      <HowRecorded />
      <SourceFamilies />
      <EvidenceBento />
      <AccessVsLicense />
      <ThreeEntities />
      <CardAnatomy />
      <HonestDefaultBanner />
      <TimeTracked />
      <FactClasses />
      <CitationVsOrigin />
      <ChallengeCard />
      <TrustPractice />
      <HandledResponsibly />
      <ReadableByEveryone />
      <Faq />
      <Cta />
    </>
  );
}
