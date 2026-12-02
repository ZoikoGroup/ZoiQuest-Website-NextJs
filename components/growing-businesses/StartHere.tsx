import SplitSection from "./SplitSection";

/** Section 2 — Start here (Start with one business question) */
export default function StartHere() {
  return (
    <SplitSection
      bg="white"
      eyebrow="Start here"
      lines={["Start with one business", "question"]}
      intro="You don't need a hundred metrics on day one. Pick one real question — about your customers, your visibility or your next move — and let the evidence point to a realistic priority."
      points={[
        "One question beats a dashboard you'll never open.",
        "A realistic priority, not a 40-item to-do list.",
        "Evidence and context, in plain language.",
      ]}
      image="/images/growing-businesses/start-one-question.webp"
      alt="Start with one business question"
      imageSide="right"
    />
  );
}
