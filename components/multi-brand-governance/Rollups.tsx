import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 4 — Tell the group story (scope-aware rollups) */
export default function Rollups() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Tell the group story"
      lines={["Scope-aware rollups —", "not one flattened number"]}
      intro="Roll brands up into a portfolio view that carries its scope: what's included, what isn't, and where the methods differ — so the group story is defensible, not a false average."
      points={[
        "A roll-up shows what it does and doesn't cover.",
        "Brand context is never erased by the group view.",
        "\"Not comparable\" appears when methods diverge.",
      ]}
      image="/images/multi-brand-governance/scope-aware-rollups.webp"
      alt="Three colleagues reviewing a laptop together on a sofa"
    />
  );
}
