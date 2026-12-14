import type { Metadata } from "next";
import {
  BreakingChanges,
  ChangeCategories,
  ChangeLabels,
  CorrectionsRollbacks,
  Deprecations,
  Faq,
  FourDates,
  Hero,
  LatestReleases,
  NoteAnatomy,
  PublishingWorkflow,
  RelatedHelp,
  SecurityUpdates,
  StayInformed,
  WhoItsFor,
} from "@/components/release-notes";

export const metadata: Metadata = {
  title: "Release Notes | ZoiQuest",
  description:
    "A permanent record of verified product changes: release labels, note anatomy, dates, breaking changes, security updates, deprecations, and revision history.",
};

export default function ReleaseNotesPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <LatestReleases />
      <WhoItsFor />
      <ChangeLabels />
      <NoteAnatomy />
      <FourDates />
      <ChangeCategories />
      <BreakingChanges />
      <SecurityUpdates />
      <Deprecations />
      <CorrectionsRollbacks />
      <PublishingWorkflow />
      <StayInformed />
      <RelatedHelp />
      <Faq />
    </main>
  );
}
