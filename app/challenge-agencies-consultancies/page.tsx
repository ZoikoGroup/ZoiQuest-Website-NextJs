import type { Metadata } from "next";
import {
  Audience,
  ClientBoundaries,
  ClientCommunication,
  CommercialPackaging,
  CompareCarefully,
  ConsistentFraming,
  Cta,
  EvidenceBanner,
  Faq,
  Hero,
  Independent,
  IndependentContext,
  QuestionsAnswered,
  RolesApprovals,
  ScaleDelivery,
} from "@/components/challenge-agencies-consultancies";

export const metadata: Metadata = {
  title: "Agencies & Consultancies | ZoiQuest Search Intelligence",
  description:
    "Understand discovery across independent client engagements. Frame search, AI-answer and market observations consistently — with source context, clear client boundaries and accountable next steps.",
};

export default function ChallengeAgenciesConsultanciesPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Each client is an independent context */}
      <IndependentContext />
      {/* Section 3 — Separation is the whole point */}
      <ClientBoundaries />
      {/* Section 4 — The same rigor, set per client */}
      <ConsistentFraming />
      {/* Section 5 — The questions client teams face */}
      <QuestionsAnswered />
      {/* Section 6 — Don't flatten clients into a leaderboard */}
      <CompareCarefully />
      {/* Section 7 — Evidence your clients can follow */}
      <ClientCommunication />
      {/* Section 8 — Who sees, who approves — per engagement */}
      <RolesApprovals />
      {/* Section 9 — Scale delivery without lowering the bar */}
      <ScaleDelivery />
      {/* Section 10 — White-label, seats and client counts — confirmed, not claimed */}
      <CommercialPackaging />
      {/* Section 11 — Across the agency */}
      <Audience />
      {/* Section 12 — A research product, per client — on its own */}
      <Independent />
      {/* Section 13 — Separate clients. Consistent rigor. Defensible findings. */}
      <EvidenceBanner />
      {/* Section 14 — Agencies & consultancies FAQ */}
      <Faq />
      {/* Section 15 — Ready to run research across clients cleanly? */}
      <Cta />
    </div>
  );
}
