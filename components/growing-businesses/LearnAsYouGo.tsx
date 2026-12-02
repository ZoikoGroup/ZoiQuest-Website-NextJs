import SplitSection from "./SplitSection";

/** Section 9 — Build good habits (Learn as you go) */
export default function LearnAsYouGo() {
  return (
    <SplitSection
      bg="tint"
      imageSide="left"
      eyebrow="Build good habits"
      lines={["Learn as you go"]}
      intro="Plain-language explanations travel with the evidence, so each decision teaches you a little more — and you build good habits early instead of inheriting bad ones."
      points={[
        "Concepts explained where you need them.",
        "Honest caveats, so you learn what's uncertain.",
        "Good instincts that scale with you.",
      ]}
      image="/images/growing-businesses/learn-as-you-go.webp"
      alt="Learn as you go"
    />
  );
}
