import type { Metadata } from "next";
import {
  AccessBoundaries,
  DataFamilies,
  DerivedIntelligence,
  EvidenceStatements,
  Faq,
  HandlingLifecycle,
  Hero,
  PurposeMinimization,
  RelatedTrustTopics,
  RetentionDisposal,
  RightsRequests,
  RolesSharingAi,
  SourceRights,
} from "@/components/data-protection";

export const metadata: Metadata = {
  title: "Data Protection | ZoiQuest",
  description:
    "How data is handled across collection, source rights, lifecycle, minimization, derived intelligence, tenant boundaries, retention, and requests.",
};

export default function DataProtectionPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <DataFamilies />
      <SourceRights />
      <HandlingLifecycle />
      <PurposeMinimization />
      <DerivedIntelligence />
      <AccessBoundaries />
      <RolesSharingAi />
      <RetentionDisposal />
      <RightsRequests />
      <EvidenceStatements />
      <RelatedTrustTopics />
      <Faq />
    </main>
  );
}
