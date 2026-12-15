import type { Metadata } from "next";
import {
  CheckingEvidence,
  DeveloperScope,
  Faq,
  FourFormats,
  Hero,
  InsideWalkthrough,
  LimitsProof,
  LiveDemoCta,
  PlannedWalkthroughs,
  PublishingWorkflow,
  ReadingAiAnswers,
  RelatedResources,
  WhoTheyreFor,
} from "@/components/product-walkthroughs";

export const metadata: Metadata = {
  title: "Product Walkthroughs | ZoiQuest",
  description:
    "Step-by-step product walkthroughs for ZoiQuest: four delivery formats, reader roles, twenty planned tasks, annotated UI specimens, AI answer separation, evidence checks, and publishing standards.",
};

export default function ProductWalkthroughsPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <FourFormats />
      <WhoTheyreFor />
      <PlannedWalkthroughs />
      <InsideWalkthrough />
      <ReadingAiAnswers />
      <CheckingEvidence />
      <DeveloperScope />
      <LimitsProof />
      <PublishingWorkflow />
      <RelatedResources />
      <LiveDemoCta />
      <Faq />
    </main>
  );
}
