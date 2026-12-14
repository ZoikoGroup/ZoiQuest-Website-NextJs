import type { Metadata } from "next";
import {
  AccessibleDocs,
  ArticleAnatomy,
  Faq,
  FeedbackCta,
  GettingStarted,
  Hero,
  PublishingLifecycle,
  RelatedHelp,
  SafeCodeExamples,
  StartByRole,
  TopicsGrid,
  TroubleshootingFormat,
  UpgradesDeprecation,
  VersionsAvailability,
} from "@/components/documentation";

export const metadata: Metadata = {
  title: "Documentation | ZoiQuest",
  description:
    "Task-first technical and user documentation for ZoiQuest: role guides, getting started, planned topics, versioning, article anatomy, safe code examples, troubleshooting, and publishing standards.",
};

export default function DocumentationPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <StartByRole />
      <GettingStarted />
      <TopicsGrid />
      <VersionsAvailability />
      <ArticleAnatomy />
      <SafeCodeExamples />
      <TroubleshootingFormat />
      <UpgradesDeprecation />
      <PublishingLifecycle />
      <AccessibleDocs />
      <FeedbackCta />
      <RelatedHelp />
      <Faq />
    </main>
  );
}
