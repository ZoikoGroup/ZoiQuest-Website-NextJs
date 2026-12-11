import type { Metadata } from "next";
import {
  CorrectionsGaps,
  CoverageMatrix,
  DecisionVsAction,
  Faq,
  FreshnessTime,
  Glossary,
  Hero,
  Integrity,
  RecordedExcluded,
  RelatedTopics,
  RetentionRights,
  RolesRedaction,
  SpecimenReceipt,
  TraceLifecycle,
} from "@/components/audit-and-decision";

export const metadata: Metadata = {
  title: "Audit & Decision Trails | ZoiQuest",
  description:
    "An audit record can help explain what was evaluated, which rule applied and what was observed afterwards. What a decision record contains and where coverage stops.",
};

export default function AuditAndDecisionPage() {
  return (
    <>
      <Hero />
      <Glossary />
      <RecordedExcluded />
      <DecisionVsAction />
      <TraceLifecycle />
      <SpecimenReceipt />
      <CoverageMatrix />
      <FreshnessTime />
      <Integrity />
      <CorrectionsGaps />
      <RolesRedaction />
      <RetentionRights />
      <RelatedTopics />
      <Faq />
    </>
  );
}
