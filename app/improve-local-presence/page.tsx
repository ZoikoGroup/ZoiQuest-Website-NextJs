import type { Metadata } from "next";
import {
  ApprovalChevrons,
  BusinessIdentity,
  Cta,
  Faq,
  Hero,
  MarketLocation,
  MissingData,
  OnPageBasics,
  PeersFreshness,
  PrivateBoundary,
  RelevanceBand,
  SignalFamilies,
  TerritoryRings,
  ThreeOutcomes,
} from "@/components/improve-local-presence";

export const metadata: Metadata = {
  title: "Improve Local Presence | ZoiQuest",
  description:
    "Understand how local business identity, search intent, accurate website details and eligible source observations reveal verifiable next steps.",
};

export default function ImproveLocalPresencePage() {
  return (
    <>
      <Hero />
      <ThreeOutcomes />
      <MarketLocation />
      <TerritoryRings />
      <BusinessIdentity />
      <RelevanceBand />
      <SignalFamilies />
      <MissingData />
      <PeersFreshness />
      <OnPageBasics />
      <PrivateBoundary />
      <ApprovalChevrons />
      <Faq />
      <Cta />
    </>
  );
}
