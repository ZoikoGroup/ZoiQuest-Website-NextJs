import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 8 — When brands change (rebrands, aliases and acquisitions) */
export default function Rebrands() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="When brands change"
      lines={["Rebrands, aliases and", "acquisitions"]}
      intro="Brands get renamed, merged and acquired. ZoiQuest treats identity reconciliation as a guardrail — with time-bounded provenance, so history stays truthful across a change rather than quietly rewritten."
      points={[
        "Aliases mapped, with the date they applied.",
        "Pre- and post-rebrand history kept distinct.",
        "Acquisitions reconciled, not silently merged.",
      ]}
      image="/images/multi-brand-governance/rebrands-aliases-acquisitions.webp"
      alt="Two colleagues reviewing printed pie charts at a desk"
    />
  );
}
