import type { Metadata } from "next";
import {
  AccessibleCatalog,
  ActionSemantics,
  BrowseCatalog,
  ConnectorStates,
  Cta,
  Faq,
  ForPartners,
  Hero,
  HonestDefaultBanner,
  HonestEmptyState,
  ListingDisclosures,
  PrecisePromise,
  WhatCatalogIs,
  WhoItServes,
} from "@/components/integration-catalog";

export const metadata: Metadata = {
  title: "Integration Catalog | ZoiQuest",
  description:
    "Browse supported connectors by their actual state, direction and access conditions — so you can tell what’s available to your organization from what’s invitation-only, conditional or still in development.",
};

export default function IntegrationCatalogPage() {
  return (
    <>
      <Hero />
      <WhatCatalogIs />
      <ConnectorStates />
      <BrowseCatalog />
      <HonestEmptyState />
      <ListingDisclosures />
      <ActionSemantics />
      <HonestDefaultBanner />
      <PrecisePromise />
      <WhoItServes />
      <ForPartners />
      <AccessibleCatalog />
      <Faq />
      <Cta />
    </>
  );
}
