import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 8 — Reputation (when an AI answer gets you wrong) */
export default function Reputation() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="Reputation"
      lines={["When an AI answer gets", "you wrong"]}
      intro="Sometimes the issue isn't absence — it's a confident, inaccurate answer. ZoiQuest is designed to surface misleading or ambiguous characterizations for human review and a legitimate response route without pretending it can edit the model."
      points={[
        "Identity and answer-context checks, with evidence.",
        "A review route — not a claim of model-editing power.",
        "Inaccuracy handled as a reputation issue, honestly.",
      ]}
      image="/images/ai-answer-discoverability/reputation-ai-answer-wrong.webp"
      alt="Close-up of hands typing on a laptop keyboard"
    />
  );
}
