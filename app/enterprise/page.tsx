import type { Metadata } from "next";
import {
  Audience,
  BuyerAssurance,
  Cta,
  DataBoundaries,
  EnterpriseView,
  EvidenceBanner,
  Faq,
  Hero,
  IdentityAccess,
  Independent,
  Methodology,
  Needs,
  Procurement,
  Residency,
  Vocabulary,
} from "@/components/enterprise";

export const metadata: Metadata = {
  title: "Enterprise | ZoiQuest Search Intelligence",
  description:
    "Discovery intelligence for complex organizations. Bring search, AI-answer and market signals into a clearer decision framework across brands, teams and regions — with governance designed for scale.",
};

export default function EnterprisePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — See across brands, markets and search surfaces */}
      <EnterpriseView />
      {/* Section 3 — Organization, tenant, workspace, brand — not the same */}
      <Vocabulary />
      {/* Section 4 — What complex organizations need */}
      <Needs />
      {/* Section 5 — One methodology across every entity */}
      <Methodology />
      {/* Section 6 — Separation and isolation, by design */}
      <DataBoundaries />
      {/* Section 7 — Access controls, as intended design */}
      <IdentityAccess />
      {/* Section 8 — Residency and privacy, confirmed with evidence */}
      <Residency />
      {/* Section 9 — Answers within two decisions */}
      <BuyerAssurance />
      {/* Section 10 — Enterprise trust is earned with evidence */}
      <EvidenceBanner />
      {/* Section 11 — A straightforward commercial review */}
      <Procurement />
      {/* Section 12 — Built around enterprise roles */}
      <Audience />
      {/* Section 13 — A standalone product — even at enterprise scale */}
      <Independent />
      {/* Section 14 — Enterprise FAQ */}
      <Faq />
      {/* Section 15 — Ready to evaluate ZoiQuest for your organization? */}
      <Cta />
    </div>
  );
}
