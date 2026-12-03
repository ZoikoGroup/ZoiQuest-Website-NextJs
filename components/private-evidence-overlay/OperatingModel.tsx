import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 2 — The operating model (your evidence, in context not in the index) */
export default function OperatingModel() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The operating model"
      lines={["Your evidence, in context", "not in the index"]}
      intro="A private evidence overlay places information you're authorized to use alongside public discovery intelligence, so you can interpret them together — while keeping the two strictly separate, with permission checked before any combined view."
      points={[
        "Public signals and private evidence stay distinct.",
        "Provenance travels with each source.",
        "Permission is checked before interpretation, not after.",
      ]}
      image="/images/private-evidence-overlay/operating-model-evidence-in-context.webp"
      alt="Colleagues reviewing printed charts and dashboards together at a meeting table"
    />
  );
}
