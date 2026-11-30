import SplitFeature from "./SplitFeature";

/** Section 3 — First principle (an opportunity is a hypothesis, not an article) */
export default function FirstPrinciple() {
  return (
    <SplitFeature
      eyebrow="First principle"
      lines={["An opportunity is a", "hypothesis, not an article"]}
      intro="ZoiQuest surfaces evidence-backed suggestions for a person to review and decide on. It doesn't write, publish or guarantee anything on your behalf."
      points={[
        "No auto-generated articles and no auto-publishing.",
        "No \"content score\" standing in for judgment.",
        "No guaranteed ranking, traffic or outcome.",
      ]}
      image="/images/content-opportunities/first-principle-hypothesis.webp"
      alt="Hand passing a stack of documents across a desk"
    />
  );
}
