import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 8 — You can undo it (reversible by design, revocable on demand) */
export default function Reversible() {
  return (
    <SplitFeature
      eyebrow="You can undo it"
      lines={["Reversible by design,", "revocable on demand"]}
      intro="Intelligence work in ZoiQuest can be re-run or undone, and a grant to ZoikoVertex can be revoked. Coupling is a choice you keep making — not a door that locks behind you."
      points={[
        "Grants are scoped and revocable.",
        "Revoking stops future handoffs cleanly.",
        "No irreversible, automatic execution.",
      ]}
      image="/images/zoikovertex-integration/reversible-revocable-on-demand.webp"
      alt="Monitor showing a line chart on a grid in a softly lit office"
    />
  );
}
