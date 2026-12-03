import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 7 — Compare carefully (comparable, not conflated) */
export default function Comparable() {
  return (
    <SplitFeature
      eyebrow="Compare carefully"
      lines={["Comparable, not", "conflated"]}
      intro="A brand in one market and a brand in another aren't automatically comparable. Shared, versioned definitions make honest comparison possible — and gates flag when it isn't."
      points={[
        "Shared definitions across the portfolio.",
        "Comparability gates before any ranking.",
        "Observed and modeled never blurred.",
      ]}
      image="/images/multi-brand-governance/comparable-not-conflated.webp"
      alt="Colleagues discussing results on a tablet at a desk"
    />
  );
}
