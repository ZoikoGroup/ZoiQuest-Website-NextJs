import type { Metadata } from "next";
import {
  Audience,
  CriticalDistinction,
  Cta,
  EvidenceBanner,
  Faq,
  Hero,
  Isolation,
  Lineage,
  OperatingModel,
  OverlayNotMerge,
  Questions,
  Rights,
  SignalsConflict,
} from "@/components/private-evidence-overlay";

export const metadata: Metadata = {
  title: "Private Evidence Overlay | ZoiQuest Search Intelligence",
  description:
    "Put private evidence in its proper context. Keep public signals and authorized private evidence distinct, explain their provenance, and check permission before any combined interpretation.",
};

export default function PrivateEvidenceOverlayPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Your evidence, in context not in the index */}
      <OperatingModel />
      {/* Section 3 — "Public" is not "public domain" */}
      <CriticalDistinction />
      {/* Section 4 — Seven rights, none of them assumed */}
      <Rights />
      {/* Section 5 — The questions data leaders ask */}
      <Questions />
      {/* Section 6 — Private evidence never feeds the public index */}
      <OverlayNotMerge />
      {/* Section 7 — Where every signal came from */}
      <Lineage />
      {/* Section 8 — When private and public signals conflict */}
      <SignalsConflict />
      {/* Section 9 — One tenant never sees another's evidence */}
      <Isolation />
      {/* Section 10 — The people guarding the data */}
      <Audience />
      {/* Section 11 — Overlay it. Never absorb it. */}
      <EvidenceBanner />
      {/* Section 12 — Private evidence overlay FAQ */}
      <Faq />
      {/* Section 13 — Ready to put private evidence in context safely? */}
      <Cta />
    </div>
  );
}
