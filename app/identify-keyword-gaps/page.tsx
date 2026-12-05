import type { Metadata } from "next";
import {
  Boundaries,
  ComparablePeers,
  ConfidenceLimitations,
  Cta,
  Decisions,
  EvidenceLadder,
  Faq,
  GapTypes,
  Hero,
  IntentTable,
  MethodSteps,
  OwnedVsSearch,
  ProblemDefinition,
  Specimens,
} from "@/components/identify-keyword-gaps";

export const metadata: Metadata = {
  title: "Identify Keyword Gaps | ZoiQuest",
  description:
    "Find opportunities where audience questions, search intent and your existing content may not line up, using comparable research and transparent evidence.",
};

export default function IdentifyKeywordGapsPage() {
  return (
    <>
      <Hero />
      <ProblemDefinition />
      <GapTypes />
      <MethodSteps />
      <IntentTable />
      <OwnedVsSearch />
      <ComparablePeers />
      <EvidenceLadder />
      <Specimens />
      <Decisions />
      <ConfidenceLimitations />
      <Boundaries />
      <Faq />
      <Cta />
    </>
  );
}
