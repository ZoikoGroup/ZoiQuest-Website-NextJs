import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 2 — The challenge (a new discovery surface you can't see or control) */
export default function Challenge() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The challenge"
      lines={["A new discovery surface", "you can't see or control"]}
      intro="AI answers decide what millions of people read about you — opaquely, differently each time, across models you don't control. The temptation is to chase hacks. The honest move is to understand it with evidence."
      points={[
        "Answers vary by prompt, model, market and moment.",
        "You can't open the model and read the rules.",
        "“Guaranteed AI citations” is a red flag, not a feature.",
      ]}
      image="/images/ai-answer-discoverability/challenge-opaque-discovery-surface.webp"
      alt="Hand pointing at charts on a laptop screen during a meeting"
    />
  );
}
