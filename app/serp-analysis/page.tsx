import {
  SerpAnalysisHero,
  SerpAnalysisWhatIsASerp,
  SerpAnalysisSearchIntent,
  SerpAnalysisHowItWorks,
  SerpAnalysisSections,
  SerpAnalysisNextStep,
} from "@/components/serp-analysis";

export default function SerpAnalysisPage() {
  return (
    <main>
      <SerpAnalysisHero />
      <SerpAnalysisWhatIsASerp />
      <SerpAnalysisSearchIntent />
      <SerpAnalysisHowItWorks />
      <SerpAnalysisSections />
      <SerpAnalysisNextStep />
    </main>
  );
}
