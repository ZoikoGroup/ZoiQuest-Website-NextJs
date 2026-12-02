import SplitSection from "./SplitSection";

/** Section 8 — Keep it simple (Focus beats a firehose of metrics) */
export default function FocusBeatsFirehose() {
  return (
    <SplitSection
      bg="white"
      eyebrow="Keep it simple"
      lines={["Focus beats a firehose of", "metrics"]}
      intro="A wall of numbers is paralysis for a small team. ZoiQuest is designed to surface a few things that matter, with the reasoning, so you can act and move on."
      points={[
        "A short, ranked list — not a 200-row export.",
        "Each item shows why it matters.",
        "Done beats perfect when you're growing.",
      ]}
      image="/images/growing-businesses/focus-beats-firehose.webp"
      alt="Focus beats a firehose of metrics"
      imageSide="right"
    />
  );
}
