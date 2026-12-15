import {
  SeoAeoChecklistsHero,
  SeoAeoWhyChecklists,
  SeoAeoWhoItsFor,
  SeoAeoHowToUseChecklist,
  SeoAeoRecordingResult,
  SeoAeoSearchChecklist,
  SeoAeoChecklistItemDetail,
  SeoAeoAnswersChecklist,
  SeoAeoVisibilityStages,
  SeoAeoHowItemsStayCurrent,
  SeoAeoEvidence,
  SeoAeoTakeItWithYou,
  SeoAeoLearnFundamentals,
  SeoAeoFaq,
} from "@/components/seo-aeo-checklists";

export default function SeoAeoChecklistsPage() {
  return (
    <main>
      <SeoAeoChecklistsHero />
      <SeoAeoWhyChecklists />
      <SeoAeoWhoItsFor />
      <SeoAeoHowToUseChecklist />
      <SeoAeoRecordingResult />
      <SeoAeoSearchChecklist />
      <SeoAeoChecklistItemDetail />
      <SeoAeoAnswersChecklist />
      <SeoAeoVisibilityStages />
      <SeoAeoHowItemsStayCurrent />
      <SeoAeoEvidence />
      <SeoAeoTakeItWithYou />
      <SeoAeoLearnFundamentals />
      <SeoAeoFaq />
    </main>
  );
}
