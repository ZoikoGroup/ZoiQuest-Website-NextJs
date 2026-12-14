import type { Metadata } from "next";
import {
  AiModelUse,
  Attribution,
  ClarificationCta,
  ExamplesTable,
  Faq,
  Hero,
  LicenseDimensions,
  Outcomes,
  OutputsExports,
  OverviewCards,
  Provenance,
  RelatedTopics,
  RevocationCorrection,
  RightsCategories,
} from "@/components/data-rights-and-licensing";

export const metadata: Metadata = {
  title: "Data Rights & Licensing | ZoiQuest",
  description:
    "Understand what data rights permit, and where restrictions may apply across source rights, personal-data rights, customer input rights, and output restrictions.",
};

export default function DataRightsAndLicensingPage() {
  return (
    <>
      <Hero />
      <OverviewCards />
      <RightsCategories />
      <Outcomes />
      <ExamplesTable />
      <Provenance />
      <LicenseDimensions />
      <Attribution />
      <AiModelUse />
      <OutputsExports />
      <RevocationCorrection />
      <ClarificationCta />
      <RelatedTopics />
      <Faq />
    </>
  );
}
