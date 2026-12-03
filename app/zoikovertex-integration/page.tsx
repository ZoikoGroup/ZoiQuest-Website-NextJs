import type { Metadata } from "next";
import {
  Audience,
  AuthorizedRequest,
  Commercials,
  Cta,
  EvidenceBanner,
  Faq,
  GovernedHandoff,
  Hero,
  OperatingModel,
  OptIn,
  Questions,
  Reversible,
  TwoKinds,
} from "@/components/zoikovertex-integration";

export const metadata: Metadata = {
  title: "ZoikoVertex Integration | ZoiQuest Search Intelligence",
  description:
    "Turn discovery insight into governed next steps. ZoiQuest and ZoikoVertex are separate products, connected only by an explicit, scoped and revocable grant with human review.",
};

export default function ZoikoVertexIntegrationPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Two products, one deliberate boundary */}
      <OperatingModel />
      {/* Section 3 — Reversible intelligence, granted execution */}
      <TwoKinds />
      {/* Section 4 — Decision, grant, entitle, authorize, execute */}
      <GovernedHandoff />
      {/* Section 5 — The questions integration raises */}
      <Questions />
      {/* Section 6 — Nothing is connected by default */}
      <OptIn />
      {/* Section 7 — What crosses over — and what never does */}
      <AuthorizedRequest />
      {/* Section 8 — Reversible by design, revocable on demand */}
      <Reversible />
      {/* Section 9 — Separate on purpose */}
      <Commercials />
      {/* Section 10 — The people on both sides of the line */}
      <Audience />
      {/* Section 11 — Insight you can trust. Action you authorize. */}
      <EvidenceBanner />
      {/* Section 12 — ZoikoVertex integration FAQ */}
      <Faq />
      {/* Section 13 — Ready to see the governed handoff? */}
      <Cta />
    </div>
  );
}
