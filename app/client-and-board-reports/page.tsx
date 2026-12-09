import type { Metadata } from "next";
import {
  BoardBrief,
  ChartTwin,
  Corrections,
  Cta,
  DataFreshness,
  Distribution,
  EvidenceChain,
  ExampleLabels,
  ExportFormats,
  Faq,
  Hero,
  KpiDefinition,
  Lifecycle,
  MarketCaveats,
  Permissions,
  PrivacyMethod,
  RelatedUseCases,
  ReportAnatomy,
  ResultStates,
  SearchSignals,
  SignOff,
  SpecimenPages,
  TrustBoundary,
  TwoAudiences,
} from "@/components/client-and-board-reports";

export const metadata: Metadata = {
  title: "Client & Board Reports | ZoiQuest Search Intelligence",
  description:
    "Turn discovery evidence into client reports and board briefs that stakeholders can examine — defined KPIs, honest result states, human sign-off and controlled distribution.",
};

export default function ClientAndBoardReportsPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — One body of evidence, two ways to read it */}
      <TwoAudiences />
      {/* Section 3 — Seven parts, in the same order every time */}
      <ReportAnatomy />
      {/* Section 4 — A brief a board can read in one sitting */}
      <BoardBrief />
      {/* Section 5 — What the finished page could look like */}
      <SpecimenPages />
      {/* Section 6 — Every example says what it is */}
      <ExampleLabels />
      {/* Section 7 — A KPI is a definition before it is a number */}
      <KpiDefinition />
      {/* Section 8 — Different signals stay in different lanes */}
      <SearchSignals />
      {/* Section 9 — Country is not language. Coverage is not translation. */}
      <MarketCaveats />
      {/* Section 10 — Eight honest states for any figure */}
      <ResultStates />
      {/* Section 11 — Say how fresh the data is, every time */}
      <DataFreshness />
      {/* Section 12 — Every chart has a text and table twin */}
      <ChartTwin />
      {/* Section 13 — Four gates before anything is delivered */}
      <Lifecycle />
      {/* Section 14 — The author never approves their own report */}
      <SignOff />
      {/* Section 15 — Trace any claim back to where it came from */}
      <EvidenceChain />
      {/* Section 16 — Sharing is scoped, never implied */}
      <Permissions />
      {/* Section 17 — Delivery is a recipient, a channel and an expiry */}
      <Distribution />
      {/* Section 18 — The public page and the protected workspace stay apart */}
      <TrustBoundary />
      {/* Section 19 — Corrected means visible, never quietly replaced */}
      <Corrections />
      {/* Section 20 — Formats we propose, not promise */}
      <ExportFormats />
      {/* Section 21 — What this page leaves out, and where the method lives */}
      <PrivacyMethod />
      {/* Section 22 — Asked and answered */}
      <Faq />
      {/* Section 23 — Keep exploring Measure & Report */}
      <RelatedUseCases />
      {/* Section 24 — See how a report could be reviewed before it is read */}
      <Cta />
    </div>
  );
}
