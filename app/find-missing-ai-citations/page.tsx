import {
  Hero,
  MentionedNotCited,
  MentionCitationSource,
  SampledGapNotGlobalAbsence,
  QuestionsBehindGap,
  WorkflowSteps,
  CitationGapSections,
  EvidenceOverHype,
  FaqSection,
  EvaluateCta,
} from "@/components/find-missing-ai-citations";

export default function FindMissingPage() {
  return (
    <main>
      <Hero />
      <MentionedNotCited />
      <MentionCitationSource />
      <SampledGapNotGlobalAbsence />
      <QuestionsBehindGap />
      <WorkflowSteps />
      <CitationGapSections />
      <EvidenceOverHype />
      <FaqSection />
      <EvaluateCta />
    </main>
  );
}
