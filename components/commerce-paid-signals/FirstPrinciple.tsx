import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 6 — First principle (visibility is not revenue) */
export default function FirstPrinciple() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="First principle"
      lines={["Visibility is not revenue"]}
      intro="Appearing on a surface — or even being clicked — is not proof of a sale, incremental return or campaign uplift. Business outcomes need authorized first-party evidence and an approved attribution model."
      points={[
        "Observed visibility doesn't prove conversion.",
        "A paid click is not revenue or ROI.",
        "No causal attribution without an approved model.",
      ]}
      image="/images/commerce-paid-signals/first-principle-visibility-not-revenue.webp"
      alt="Team reviewing printed charts with a calculator on a table"
    />
  );
}
