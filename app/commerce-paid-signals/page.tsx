import type { Metadata } from "next";
import {
  Audience,
  Boundary,
  Capabilities,
  Cta,
  EvidenceBanner,
  Faq,
  FirstPrinciple,
  Glossary,
  HelpsAnswer,
  Hero,
  HowInterpreted,
  Independent,
  Misreadings,
  PaidHonestly,
  Safeguards,
  Surfaces,
} from "@/components/commerce-paid-signals";

export const metadata: Metadata = {
  title: "Commerce & Paid Signals | ZoiQuest Market & Authority",
  description:
    "See how commerce discovery works across search, listing and paid surfaces. Connect the questions behind commercial visibility with the evidence that can support decisions.",
};

export default function CommercePaidSignalsPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Where products are discovered — kept separate */}
      <Surfaces />
      {/* Section 3 — Observed presence is not spend */}
      <PaidHonestly />
      {/* Section 4 — Where offers are encountered */}
      <HelpsAnswer />
      {/* Section 5 — Some issues are SEO, others are ad spend */}
      <Boundary />
      {/* Section 6 — Visibility is not revenue */}
      <FirstPrinciple />
      {/* Section 7 — Eligibility, period, definition, uncertainty, decision */}
      <HowInterpreted />
      {/* Section 8 — What needs authorized access */}
      <Glossary />
      {/* Section 9 — What commerce signals can't prove */}
      <Misreadings />
      {/* Section 10 — What must match before you compare */}
      <Safeguards />
      {/* Section 11 — Commerce signals is not an ad platform */}
      <Capabilities />
      {/* Section 12 — Four surfaces, four kinds of evidence — never one score */}
      <EvidenceBanner />
      {/* Section 13 — One capability, different jobs */}
      <Audience />
      {/* Section 14 — Observe here. Run campaigns separately. */}
      <Independent />
      {/* Section 15 — Commerce & paid signals FAQ */}
      <Faq />
      {/* Section 16 — Ready to read commerce discovery — surface by surface? */}
      <Cta />
    </div>
  );
}
