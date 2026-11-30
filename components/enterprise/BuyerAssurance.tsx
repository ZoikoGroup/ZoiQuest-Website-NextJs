import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 9 — Buyer assurance (answers within two decisions) */
export default function BuyerAssurance() {
  return (
    <SplitFeature
      eyebrow="Buyer assurance"
      lines={["Answers within two", "decisions"]}
      intro="Evaluation shouldn't be a maze. Methodology, limitations, security and privacy summaries, and a real human contact are designed to be a couple of clicks away."
      points={[
        "Data methodology and known limitations, in the open.",
        "Security and privacy summaries, with a documentation path.",
        "A legitimate human-contact route — not a dead end.",
      ]}
      image="/images/enterprise/buyer-assurance-documentation.webp"
      alt="Two colleagues high-fiving at a desk"
    />
  );
}
