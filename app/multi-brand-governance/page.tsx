import type { Metadata } from "next";
import {
  Audience,
  Boundaries,
  Challenge,
  Comparable,
  Cta,
  EvidenceBanner,
  Faq,
  Governance,
  Hero,
  Hierarchy,
  Independent,
  Questions,
  Rebrands,
  Rollups,
} from "@/components/multi-brand-governance";

export const metadata: Metadata = {
  title: "Multi-Brand Governance | ZoiQuest Search Intelligence",
  description:
    "Understand discovery across brands without losing the boundaries that matter. Tell a defensible group story while keeping each brand, domain, market and language in its own context.",
};

export default function MultiBrandGovernancePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Many brands, measured every which way */}
      <Challenge />
      {/* Section 3 — Five things that define every observation */}
      <Boundaries />
      {/* Section 4 — Scope-aware rollups — not one flattened number */}
      <Rollups />
      {/* Section 5 — The questions a brand portfolio raises */}
      <Questions />
      {/* Section 6 — A hierarchy, with dimensions across it */}
      <Hierarchy />
      {/* Section 7 — Comparable, not conflated */}
      <Comparable />
      {/* Section 8 — Rebrands, aliases and acquisitions */}
      <Rebrands />
      {/* Section 9 — Consistent checks across every brand */}
      <Governance />
      {/* Section 10 — The people governing the portfolio */}
      <Audience />
      {/* Section 11 — Govern discovery here. Execute separately. */}
      <Independent />
      {/* Section 12 — A group story you can defend */}
      <EvidenceBanner />
      {/* Section 13 — Multi-brand governance FAQ */}
      <Faq />
      {/* Section 14 — Ready to govern discovery across your brands? */}
      <Cta />
    </div>
  );
}
