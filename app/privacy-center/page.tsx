import type { Metadata } from "next";
import {
  ContactController,
  Faq,
  Hero,
  HowRequestsWork,
  IdentityReps,
  NoticeDirectory,
  NoticeHistory,
  PrivacyChoices,
  QuickActions,
  RelatedTopics,
  RequestForm,
  RightsOverview,
  TrackCase,
} from "@/components/privacy-center";

export const metadata: Metadata = {
  title: "Privacy Center | ZoiQuest",
  description:
    "Find our privacy notices, understand your options and contact us about your personal data. Policies and requests.",
};

export default function PrivacyCenterPage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <NoticeDirectory />
      <RightsOverview />
      <HowRequestsWork />
      <RequestForm />
      <IdentityReps />
      <TrackCase />
      <PrivacyChoices />
      <NoticeHistory />
      <ContactController />
      <RelatedTopics />
      <Faq />
    </>
  );
}
