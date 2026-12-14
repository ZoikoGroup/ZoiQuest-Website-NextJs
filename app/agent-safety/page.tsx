import type { Metadata } from "next";
import {
  Cta,
  DecisionReceipt,
  Evidence,
  ExecutionFlow,
  FailClosed,
  Faq,
  Hero,
  HumanReview,
  InjectionBoundary,
  Pillars,
  RelatedTopics,
  RiskTiers,
} from "@/components/agent-safety";

export const metadata: Metadata = {
  title: "Agent Safety | ZoiQuest",
  description:
    "How agent-started actions in ZoiQuest are meant to be constrained, reviewed, denied, recorded and stopped: risk tiers, human approval, decision receipts and fail-closed handling.",
};

export default function AgentSafetyPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Six safeguards around every action */}
      <Pillars />
      {/* Section 3 — Every action passes independent checks */}
      <ExecutionFlow />
      {/* Section 4 — Text can suggest. Only policy can permit. */}
      <InjectionBoundary />
      {/* Section 5 — The higher the risk, the more checks it needs */}
      <RiskTiers />
      {/* Section 6 — Approval is scoped, time-bound and revocable */}
      <HumanReview />
      {/* Section 7 — Every decision leaves a record */}
      <DecisionReceipt />
      {/* Section 8 — "Verified" only comes from signed evidence */}
      <Evidence />
      {/* Section 9 — Seen an agent do something it shouldn't? */}
      <Cta />
      {/* Section 10 — Where the detail lives */}
      <RelatedTopics />
      {/* Section 11 — When in doubt, it fails closed */}
      <FailClosed />
      {/* Section 12 — Frequently asked */}
      <Faq />
    </div>
  );
}
