import type { Metadata } from "next";
import {
  AccessibleHelp,
  AnswerAnatomy,
  BrowseTopics,
  CommonSymptoms,
  ExampleAnswers,
  Faq,
  Hero,
  HowAnswerWorks,
  PublishingLifecycle,
  RelatedHelp,
  SearchNoResults,
  SecurityBypass,
  ServiceStatus,
  StillNeedHelpCta,
  WhatNotToShare,
} from "@/components/help-center";

export const metadata: Metadata = {
  title: "Help Center | ZoiQuest",
  description:
    "Symptom-first troubleshooting help for ZoiQuest: security escalation bypass, common symptoms, answer anatomy, planned collections, service status, and FAQs.",
};

export default function HelpCenterPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <SecurityBypass />
      <CommonSymptoms />
      <HowAnswerWorks />
      <AnswerAnatomy />
      <SearchNoResults />
      <BrowseTopics />
      <WhatNotToShare />
      <ServiceStatus />
      <ExampleAnswers />
      <PublishingLifecycle />
      <AccessibleHelp />
      <StillNeedHelpCta />
      <RelatedHelp />
      <Faq />
    </main>
  );
}
