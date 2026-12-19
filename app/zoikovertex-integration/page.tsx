import type { Metadata } from "next";
import {
  ActionRiskLevels,
  AgenciesClients,
  AiSafety,
  DataSharing,
  Faq,
  Hero,
  Permissions,
  RelatedDeveloper,
  Results,
  TheHandoff,
  TwoProducts,
  WhatGetsHandedOver,
  WhenThingsGoWrong,
  WhoItsFor,
} from "@/components/zoikovertex-integration";

export const metadata: Metadata = {
  title: "ZoikoVertex Integration | ZoiQuest",
  description:
    "ZoiQuest helps explain discovery signals. ZoikoVertex is a separate product that may carry out reviewed actions where it's released. Learn how a governed handoff is designed.",
};

export default function ZoikoVertexIntegrationPage() {
  return (
    <main className="w-full overflow-x-clip">
      <Hero />
      <TwoProducts />
      <WhoItsFor />
      <TheHandoff />
      <WhatGetsHandedOver />
      <Permissions />
      <AgenciesClients />
      <DataSharing />
      <ActionRiskLevels />
      <Results />
      <AiSafety />
      <WhenThingsGoWrong />
      <RelatedDeveloper />
      <Faq />
    </main>
  );
}
