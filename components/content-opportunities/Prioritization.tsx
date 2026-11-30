import SplitFeature from "./SplitFeature";

/** Section 7 — Prioritization (ranked by evidence, not a black-box score) */
export default function Prioritization() {
  return (
    <SplitFeature
      imageSide="left"
      eyebrow="Prioritization"
      lines={["Ranked by evidence — not", "a black-box score"]}
      intro={'Opportunities are ordered by the strength of their evidence and their relevance to your goals, with the reasoning visible — not hidden inside a single "content score."'}
      points={[
        "Each ranking shows the evidence behind it.",
        "Business relevance is yours to weight.",
        "A number never replaces editorial judgment.",
      ]}
      image="/images/content-opportunities/prioritization-ranked-by-evidence.webp"
      alt="Smiling professional holding printed reports in an office"
    />
  );
}
