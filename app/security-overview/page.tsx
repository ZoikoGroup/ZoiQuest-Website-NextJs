import type { Metadata } from "next";
import {
  BuildSupplyRecover,
  ControlFamilies,
  DataProtection,
  DisclosureAnatomy,
  EvidenceAccess,
  EvidenceMaturity,
  Faq,
  FrameworksCertifications,
  Hero,
  IdentityAccess,
  MonitoringResponse,
  RelatedTrustTopics,
  ScopeOverview,
  TrustBoundaries,
} from "@/components/security-overview";

export const metadata: Metadata = {
  title: "Security Overview | ZoiQuest",
  description:
    "How to evaluate ZoiQuest security controls: identity and access, data protection, monitoring, secure development, resilience, and governance.",
};

export default function SecurityOverviewPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <ScopeOverview />
      <EvidenceMaturity />
      <ControlFamilies />
      <IdentityAccess />
      <DataProtection />
      <TrustBoundaries />
      <MonitoringResponse />
      <BuildSupplyRecover />
      <DisclosureAnatomy />
      <FrameworksCertifications />
      <EvidenceAccess />
      <RelatedTrustTopics />
      <Faq />
    </main>
  );
}
