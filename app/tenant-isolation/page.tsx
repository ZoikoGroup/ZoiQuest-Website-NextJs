import type { Metadata } from "next";
import {
  BoundaryModel,
  Cta,
  EnforcementSequence,
  EvidenceMethodology,
  Exceptions,
  Faq,
  Hero,
  LeakSurfaces,
  LogicalVsPhysical,
  RelatedTopics,
  ResourceScoping,
  TenantHierarchy,
  ThreeLayers,
} from "@/components/tenant-isolation";

export const metadata: Metadata = {
  title: "Tenant Isolation | ZoiQuest",
  description:
    "An isolation design keeps each tenant's private resources separate through authenticated identity and context-specific authorization. Logical and rights boundaries.",
};

export default function TenantIsolationPage() {
  return (
    <>
      <Hero />
      <ThreeLayers />
      <TenantHierarchy />
      <LogicalVsPhysical />
      <EnforcementSequence />
      <BoundaryModel />
      <LeakSurfaces />
      <ResourceScoping />
      <Exceptions />
      <EvidenceMethodology />
      <RelatedTopics />
      <Faq />
      <Cta />
    </>
  );
}
