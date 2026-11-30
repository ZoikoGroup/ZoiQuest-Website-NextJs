import type { Metadata } from "next";
import {
  Audience,
  Capabilities,
  Cta,
  DecisionRegister,
  EvidenceBanner,
  Faq,
  FiveStates,
  GovernedWorkflow,
  HelpsAnswer,
  Hero,
  Independent,
  OperatingLoop,
  ReportAnatomy,
  Reproducibility,
} from "@/components/reports-governed-workflows";

export const metadata: Metadata = {
  title: "Reports & Governed Workflows | ZoiQuest Content & Operations",
  description:
    "Make reporting explainable and keep decisions accountable. Connect discovery signals, documented methods, reviewed recommendations and governed next steps — with people in control.",
};

export default function ReportsGovernedWorkflowsPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — From an observation to an authorized action */}
      <FiveStates />
      {/* Section 3 — A report is a scoped evidence product */}
      <ReportAnatomy />
      {/* Section 4 — Reporting leaders can trust */}
      <HelpsAnswer />
      {/* Section 5 — Roles and approvals that don't cross */}
      <GovernedWorkflow />
      {/* Section 6 — Every decision is recorded and reversible */}
      <DecisionRegister />
      {/* Section 7 — The same inputs give the same report */}
      <Reproducibility />
      {/* Section 8 — Observe, explain, prioritize, act, verify */}
      <OperatingLoop />
      {/* Section 9 — Reporting turns evidence into accountable decisions */}
      <Capabilities />
      {/* Section 10 — A decision you can defend beats a dashboard you can't */}
      <EvidenceBanner />
      {/* Section 11 — One capability, different jobs */}
      <Audience />
      {/* Section 12 — Decide here. Execute with a separate grant. */}
      <Independent />
      {/* Section 13 — Reports & governed workflows FAQ */}
      <Faq />
      {/* Section 14 — Ready to make reporting accountable? */}
      <Cta />
    </div>
  );
}
