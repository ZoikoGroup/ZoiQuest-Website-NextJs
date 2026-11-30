import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 5 — Comparable, not conflated (one methodology across every entity) */
export default function Methodology() {
  return (
    <SplitFeature
      imageSide="left"
      eyebrow="Comparable, not conflated"
      lines={["One methodology across", "every entity"]}
      intro="So a figure in one brand or market means the same thing in another — with observed kept apart from modeled, and the source and period always in view."
      points={[
        "Shared, versioned definitions across the organization.",
        "Observed, estimated and forecast never blurred.",
        "Comparability gates flag what can't be compared.",
      ]}
      image="/images/enterprise/methodology-across-entities.webp"
      alt="Engineer pointing at code on a monitor while a colleague looks on"
    />
  );
}
