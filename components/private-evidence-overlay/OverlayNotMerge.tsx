import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 6 — Overlay, not merge (private evidence never feeds the public index) */
export default function OverlayNotMerge() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="Overlay, not merge"
      lines={["Private evidence never", "feeds the public index"]}
      intro="An overlay sits on top for your interpretation — it doesn't flow back into shared, rights-qualified intelligence. Your data stays yours, in your tenant, and never becomes someone else's benchmark."
      points={[
        "Private evidence stays inside your tenant.",
        "It never enriches the public index.",
        "No reuse as another customer's comparison.",
      ]}
      image="/images/private-evidence-overlay/overlay-never-feeds-public-index.webp"
      alt="Man working late at a laptop showing a rising bar chart, a cup of tea beside him"
    />
  );
}
