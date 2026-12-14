import type { Metadata } from "next";
import {
  Accessibility,
  AnchorText,
  BetterLink,
  Boundary,
  Crawlable,
  Cta,
  Eligibility,
  EvidenceLabels,
  Faq,
  Hero,
  HonestDefault,
  HumanReview,
  Limits,
  LinkTypes,
  Method,
  Restraint,
  TheTask,
} from "@/components/improve-internal-links";

export const metadata: Metadata = {
  title: "Improve Internal Links | ZoiQuest Search Intelligence",
  description:
    "Help readers reach the right next page, and help search systems discover your URLs through genuine, crawlable links — guided by evidence and reviewed by a person, never auto-inserted.",
};

export default function ImproveInternalLinksPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Good pages readers never reach */}
      <TheTask />
      {/* Section 3 — Map, validate, recommend, approve */}
      <Method />
      {/* Section 4 — Not every link plays the same role */}
      <LinkTypes />
      {/* Section 5 — Crawlable is not the same as clickable */}
      <Crawlable />
      {/* Section 6 — The eligibility checklist */}
      <Eligibility />
      {/* Section 7 — Observed, inferred, or simply not in the sample */}
      <EvidenceLabels />
      {/* Section 8 — "Orphaned" only means "not in our sample." */}
      <HonestDefault />
      {/* Section 9 — What a better link looks like */}
      <BetterLink />
      {/* Section 10 — Human review and control */}
      <HumanReview />
      {/* Section 11 — Anchor text, done with restraint */}
      <AnchorText />
      {/* Section 12 — What internal linking can't promise */}
      <Limits />
      {/* Section 13 — Link where it helps, not everywhere */}
      <Restraint />
      {/* Section 14 — ZoiQuest recommends. Changes happen elsewhere. */}
      <Boundary />
      {/* Section 15 — Anchors that work for every reader */}
      <Accessibility />
      {/* Section 16 — Improve internal links — FAQ */}
      <Faq />
      {/* Section 17 — See how internal-link guidance is being designed */}
      <Cta />
    </div>
  );
}
