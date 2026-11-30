import type { Metadata } from "next";
import {
  Challenge,
  Compare,
  Cta,
  Evidence,
  Faq,
  Hero,
  InternationalSeo,
  LocalSeo,
  ObservationExample,
  Priorities,
  Provenance,
  Signals,
  SiteStructure,
  SixDimensions,
  Trust,
  WalkThrough,
} from "@/components/international-local-seo-v2";

export const metadata: Metadata = {
  title: "International & Local SEO | ZoiQuest Content & Operations",
  description:
    "Understand how search and local discovery differ across countries, languages and locations — with clear methods, coverage context and evidence, so no market is treated as the same.",
};

export default function InternationalLocalSeoPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — Discovery isn't the same in every market */}
      <Challenge />
      {/* Section 3 — Six dimensions, kept separate */}
      <SixDimensions />
      {/* Section 4 — Translation is only the beginning */}
      <InternationalSeo />
      {/* Section 5 — Local results depend on place */}
      <LocalSeo />
      {/* Section 6 — Walk through your markets with our team */}
      <WalkThrough />
      {/* Section 7 — Five search surfaces, never blended */}
      <Signals />
      {/* Section 8 — Provenance on every observation */}
      <Provenance />
      {/* Section 9 — Localized URLs, checked before they're trusted */}
      <SiteStructure />
      {/* Section 10 — Evidence you can examine */}
      <Evidence />
      {/* Section 11 — Read one observation, annotated */}
      <ObservationExample />
      {/* Section 12 — Compare what is comparable */}
      <Compare />
      {/* Section 13 — Priorities with context and an owner */}
      <Priorities />
      {/* Section 14 — Trust you can follow up on */}
      <Trust />
      {/* Section 15 — Frequently asked */}
      <Faq />
      {/* Section 16 — Understand every market on its own terms */}
      <Cta />
    </div>
  );
}
