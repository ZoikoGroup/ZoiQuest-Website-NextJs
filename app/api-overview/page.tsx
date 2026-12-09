import type { Metadata } from "next";
import {
  AccessibleDocs,
  Authentication,
  BeforeYouIntegrate,
  Cta,
  DeveloperSurface,
  ErrorsRetries,
  ExampleRequest,
  Faq,
  FirstCallSteps,
  GettingHelp,
  HandleSecrets,
  Hero,
  HonestDefaultBanner,
  ScopesConsent,
  Standards,
} from "@/components/api-overview";

export const metadata: Metadata = {
  title: "API Overview | ZoiQuest",
  description:
    "Understand how to check whether access exists, authenticate safely, read what authorization scopes mean, and find the approved reference material — before you write a single line against ZoiQuest.",
};

export default function ApiOverviewPage() {
  return (
    <>
      <Hero />
      <BeforeYouIntegrate />
      <FirstCallSteps />
      <Authentication />
      <ScopesConsent />
      <ExampleRequest />
      <ErrorsRetries />
      <HonestDefaultBanner />
      <HandleSecrets />
      <AccessibleDocs />
      <Standards />
      <DeveloperSurface />
      <GettingHelp />
      <Faq />
      <Cta />
    </>
  );
}
