import type { Metadata } from "next";
import {
  ApprovalDecisionTrail,
  Cta,
  DecisionMetro,
  DenialRecovery,
  Faq,
  Hero,
  PermissionKeys,
  RelatedGuidance,
  RequestPacketDiff,
  Tiers,
  TrustZones,
} from "@/components/approve-governed-actions";

export const metadata: Metadata = {
  title: "Approve Governed Actions | ZoiQuest",
  description:
    "See how an AI-assisted recommendation could become a reviewed, attributable and explicitly authorized action, without mixing up discovery, decision, approval and execution.",
};

export default function ApproveGovernedActionsPage() {
  return (
    <>
      <Hero />
      <Tiers />
      <DecisionMetro />
      <PermissionKeys />
      <RequestPacketDiff />
      <DenialRecovery />
      <TrustZones />
      <ApprovalDecisionTrail />
      <Faq />
      <RelatedGuidance />
      <Cta />
    </>
  );
}
