import type { Metadata } from "next";
import {
  Audience,
  AuthorizationChain,
  Conditional,
  Cta,
  DenyByDefault,
  EvidenceBanner,
  ExportGoverned,
  Faq,
  Gates,
  Governed,
  Hero,
  OperatingModel,
  Questions,
  RightsTravel,
} from "@/components/api-data-access";

export const metadata: Metadata = {
  title: "API & Data Access | ZoiQuest Search Intelligence",
  description:
    "Understand authorized data access. See how discovery evidence is meant to be read and exported under governance — every request passing an independent chain of checks, with rights that travel with the data.",
};

export default function ApiDataAccessPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Access is authorized, not open */}
      <OperatingModel />
      {/* Section 3 — Seven checks, every one of them required */}
      <Gates />
      {/* Section 4 — The authorization chain, every single call */}
      <AuthorizationChain />
      {/* Section 5 — Deny by default, allow by evidence */}
      <DenyByDefault />
      {/* Section 6 — The questions data & security teams ask */}
      <Questions />
      {/* Section 7 — Not every dataset can be processed the same way */}
      <RightsTravel />
      {/* Section 8 — Governed, versioned and traceable */}
      <Governed />
      {/* Section 9 — Export respects the same gates */}
      <ExportGoverned />
      {/* Section 10 — Described as proposed — confirmed with evidence */}
      <Conditional />
      {/* Section 11 — The people who review access */}
      <Audience />
      {/* Section 12 — Every request earns its access. */}
      <EvidenceBanner />
      {/* Section 13 — API & data access FAQ */}
      <Faq />
      {/* Section 14 — Ready to review the access model? */}
      <Cta />
    </div>
  );
}
