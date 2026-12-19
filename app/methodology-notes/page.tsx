import type { Metadata } from "next";
import {
  BiasCausalLimits,
  ExampleMethodNote,
  Faq,
  Hero,
  MethodFamilies,
  MethodNotesFilter,
  MetricMeanings,
  NoteAnatomy,
  ProvenanceReproducibility,
  RelatedResearch,
  SamplingDenominators,
  UncertaintySection,
  VersionsCorrections,
  WhoItsFor,
} from "@/components/methodology-notes";

export const metadata: Metadata = {
  title: "Methodology Notes | ZoiQuest",
  description:
    "The public explanation behind our research: what was asked, who was sampled, how metrics are defined, what's missing and how sure we are.",
};

export default function MethodologyNotesPage() {
  return (
    <main className="w-full overflow-x-clip">
      <Hero />
      <MethodNotesFilter />
      <WhoItsFor />
      <NoteAnatomy />
      <MethodFamilies />
      <ExampleMethodNote />
      <MetricMeanings />
      <SamplingDenominators />
      <UncertaintySection />
      <BiasCausalLimits />
      <ProvenanceReproducibility />
      <VersionsCorrections />
      <RelatedResearch />
      <Faq />
    </main>
  );
}
