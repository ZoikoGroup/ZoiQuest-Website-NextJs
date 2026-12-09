import type { Metadata } from "next";
import {
  Boundaries,
  ComparabilityGate,
  Cta,
  DemandMeaning,
  EmptyZeroStale,
  EvidenceStatus,
  Faq,
  Hero,
  MethodSteps,
  PeriodAndUnits,
  RelatedDestinations,
  ResponsibleAction,
  SignalClasses,
  SourceRightsVersions,
  SourcesAndClasses,
  TerritoryAndLanguage,
  TrendInterpretation,
} from "@/components/market-demand";

export const metadata: Metadata = {
  title: "Market Demand | ZoiQuest",
  description:
    "Read market demand signals with source, observation class, territory, language, period, and comparability context kept together.",
};

export default function MarketDemandPage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <DemandMeaning />
      <SignalClasses />
      <SourcesAndClasses />
      <TerritoryAndLanguage />
      <EvidenceStatus />
      <PeriodAndUnits />
      <ComparabilityGate />
      <TrendInterpretation />
      <EmptyZeroStale />
      <ResponsibleAction />
      <MethodSteps />
      <Boundaries />
      <SourceRightsVersions />
      <RelatedDestinations />
      <Faq />
      <Cta />
    </main>
  );
}
