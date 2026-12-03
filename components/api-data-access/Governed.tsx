import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 8 — Built to last (governed, versioned and traceable) */
export default function Governed() {
  return (
    <SplitFeature
      bg="tint"
      eyebrow="Built to last"
      lines={["Governed, versioned and", "traceable"]}
      intro="Access that teams can build on needs stable contracts and clear lineage — so an integration doesn't break silently, and every record can be traced to its source."
      points={[
        "Versioned schema and compatibility, by design.",
        "Provenance on every observation.",
        "Observed and modeled stay distinct.",
      ]}
      image="/images/api-data-access/governed-versioned-traceable.webp"
      alt="Person at a laptop showing a product sales bar chart"
    />
  );
}
