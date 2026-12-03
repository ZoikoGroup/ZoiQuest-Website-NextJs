import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 9 — Act responsibly (evidence-based changes, not hacks) */
export default function ActResponsibly() {
  return (
    <SplitFeature
      imageSide="left"
      eyebrow="Act responsibly"
      lines={["Evidence-based changes,", "not hacks"]}
      intro="Opportunities are tied to observed gaps and sources, reviewed by a person before anything ships — so you improve the real evidence a model can draw on, rather than chasing tricks that don't last."
      points={[
        "Source-backed gaps, not guesswork.",
        "Human approval before any change.",
        "No automated publishing, no manipulation.",
      ]}
      image="/images/ai-answer-discoverability/act-evidence-based-changes.webp"
      alt="Laptop, coffee mug, notepad and phone on a wooden desk"
    />
  );
}
