import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 2 — The challenge (many brands, measured every which way) */
export default function Challenge() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The challenge"
      lines={["Many brands, measured", "every which way"]}
      intro="Every brand uses a different tool, a different definition, a different market. Leadership wants one group story — but flattening the brands hides the nuance, and leaving them apart means no story at all."
      points={[
        "Inconsistent definitions make brands incomparable.",
        "A single blended number hides what matters.",
        "Rebrands and acquisitions break the history.",
      ]}
      image="/images/multi-brand-governance/challenge-many-brands.webp"
      alt="Colleagues taking notes around a sunlit wooden table"
    />
  );
}
