import type { Metadata } from "next";
import {
  AuditQuestions,
  Audience,
  CostOfWrongFix,
  CrawlBudget,
  Cta,
  DevReadyTicket,
  DiscoveryChain,
  EvidenceBanner,
  FailureClasses,
  Faq,
  FindingAnatomy,
  Hero,
  IndexingControls,
  PlatformStatus,
  Rendering,
  Scenarios,
  TheTask,
  Toolkit,
  Triage,
  WholeJourney,
  Workflow,
} from "@/components/audit-technical-seo";

export const metadata: Metadata = {
  title: "Audit Technical SEO | ZoiQuest Search Intelligence",
  description:
    "Find what holds your site back from discovery. Locate crawl, indexing, rendering and site-health issues with evidence — and triage what to investigate first.",
};

export default function AuditTechnicalSeoPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Why could important pages be hard to discover? */}
      <TheTask />
      {/* Section 3 — Six things that are not interchangeable */}
      <DiscoveryChain />
      {/* Section 4 — A platform status is not a Google verdict */}
      <PlatformStatus />
      {/* Section 5 — robots.txt, noindex and canonical do different things */}
      <IndexingControls />
      {/* Section 6 — The questions a technical audit raises */}
      <AuditQuestions />
      {/* Section 7 — Discover, classify, locate, triage, verify */}
      <Workflow />
      {/* Section 8 — The cost of fixing the wrong thing */}
      <CostOfWrongFix />
      {/* Section 9 — Where discovery usually breaks */}
      <FailureClasses />
      {/* Section 10 — Rendering can change what's discoverable */}
      <Rendering />
      {/* Section 11 — Which failure mode to investigate first */}
      <Triage />
      {/* Section 12 — Scenarios teams run into */}
      <Scenarios />
      {/* Section 13 — What a finding has to carry */}
      <FindingAnatomy />
      {/* Section 14 — Crawl budget, in plain terms */}
      <CrawlBudget />
      {/* Section 15 — The whole journey — not just the toolset */}
      <WholeJourney />
      {/* Section 16 — From a finding to a dev-ready ticket */}
      <DevReadyTicket />
      {/* Section 17 — The capabilities behind this use case */}
      <Toolkit />
      {/* Section 18 — The people running the audit */}
      <Audience />
      {/* Section 19 — Fix the link that's actually broken. */}
      <EvidenceBanner />
      {/* Section 20 — Audit technical SEO FAQ */}
      <Faq />
      {/* Section 21 — Ready to find what's holding your site back? */}
      <Cta />
    </div>
  );
}
