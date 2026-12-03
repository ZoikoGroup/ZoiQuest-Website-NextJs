import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 4 — The shift (coordinate at the topic level, don't conflate the metrics) */
export default function Shift() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="The shift"
      lines={["Coordinate at the topic", "level don't conflate the", "metrics"]}
      intro="Channels align where they're about the same question or audience — a topic, a cohort, an intent. That's where coordination lives. Their numbers still stay in their own units."
      points={[
        "Align on topics, cohorts and intent — not sums.",
        "See where organic and paid reinforce or compete.",
        "Each metric keeps its own unit and source.",
      ]}
      image="/images/organic-paid-coordination/shift-coordinate-dont-conflate.webp"
      alt="Hands typing on a laptop showing a sales dashboard beside a coffee cup"
    />
  );
}
