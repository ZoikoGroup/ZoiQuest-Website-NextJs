import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 8 — The hard one (attribution is not incrementality) */
export default function Attribution() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="The hard one"
      lines={["Attribution is not", "incrementality"]}
      intro="Giving a channel credit for a conversion isn't proof that channel caused it — or that the outcome wouldn't have happened anyway. ZoiQuest keeps attribution and causal incrementality distinct, and never invents ROAS."
      points={[
        "Attribution models are disclosed, not assumed.",
        "Incrementality needs a real test, not a touch.",
        "No invented ROI, ROAS or “doubled conversions.”",
      ]}
      image="/images/organic-paid-coordination/attribution-vs-incrementality.webp"
      alt="Person reviewing a reporting dashboard on a laptop at an outdoor table"
    />
  );
}
