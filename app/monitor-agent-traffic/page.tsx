import type { Metadata } from "next";
import {
  BlindSpots,
  CrawlerIdentity,
  Cta,
  Faq,
  Glossary,
  Hero,
  MetricDefinitions,
  MissingEvidence,
  OnePageManyRequests,
  PeriodSelection,
  PrivacyBoundary,
  QualifiedExample,
  RelatedUseCases,
  RequestNotVisit,
  ReviewApproval,
  RobotsPolicy,
  SourceProvenance,
  StatusCodes,
  TeamQuestions,
} from "@/components/monitor-agent-traffic";

export const metadata: Metadata = {
  title: "Monitor Agent Traffic | ZoiQuest Search Intelligence",
  description:
    "Understand which automated requests can be observed and qualified — verified, claimed or unknown — without confusing crawler activity with visits, AI citations or business outcomes.",
};

export default function MonitorAgentTrafficPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — A request is not a visit */}
      <RequestNotVisit />
      {/* Section 3 — The questions teams actually ask */}
      <TeamQuestions />
      {/* Section 4 — What each term means, and what it never does */}
      <Glossary />
      {/* Section 5 — From a claim to a verified name */}
      <CrawlerIdentity />
      {/* Section 6 — One page, many requests */}
      <OnePageManyRequests />
      {/* Section 7 — Dates, with the timezone in plain sight */}
      <PeriodSelection />
      {/* Section 8 — Every figure carries its own definition */}
      <MetricDefinitions />
      {/* Section 9 — Four reasons a log never tells the whole story */}
      <BlindSpots />
      {/* Section 10 — An outcome is not proof of reading */}
      <StatusCodes />
      {/* Section 11 — A request for good manners, not a lock */}
      <RobotsPolicy />
      {/* Section 12 — A synthetic record, with the secrets removed */}
      <SourceProvenance />
      {/* Section 13 — Specimen values, rights-cleared method */}
      <QualifiedExample />
      {/* Section 14 — Say it is missing. Do not draw a zero. */}
      <MissingEvidence />
      {/* Section 15 — Private logs stay in custody */}
      <PrivacyBoundary />
      {/* Section 16 — Every public claim has two signatures */}
      <ReviewApproval />
      {/* Section 17 — Keep exploring Measure & Report */}
      <RelatedUseCases />
      {/* Section 18 — Questions about agent traffic */}
      <Faq />
      {/* Section 19 — See which automated requests can be qualified. */}
      <Cta />
    </div>
  );
}
