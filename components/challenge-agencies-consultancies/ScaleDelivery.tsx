import SplitSection from "./SplitSection";

/** Section 9 — Do it repeatably (Scale delivery without lowering the bar) */
export default function ScaleDelivery() {
  return (
    <SplitSection
      bg="tint"
      eyebrow="Do it repeatably"
      lines={["Scale delivery without", "lowering the bar"]}
      intro="A consistent research-to-recommendation method means new engagements start from a known-good baseline, and quality travels across the team."
      points={[
        "A repeatable method across engagements.",
        "Shared definitions so results are legible.",
        "Onboarding a new client isn't starting from zero.",
      ]}
      image="/images/challenge-agencies-consultancies/scale-delivery-repeatably.webp"
      alt="Scale delivery repeatably"
      imageSide="right"
    />
  );
}
