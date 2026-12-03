import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 8 — Disagreement is data (when private and public signals conflict) */
export default function SignalsConflict() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Disagreement is data"
      lines={["When private and public", "signals conflict"]}
      intro="Your first-party evidence will sometimes contradict public observations. That mismatch is a finding, not an error to hide — ZoiQuest is designed to show the conflict and its sources, so a person can judge it."
      points={[
        "Contradictions surfaced as explicit states.",
        "Each side keeps its own source and period.",
        "No silent averaging of disagreeing signals.",
      ]}
      image="/images/private-evidence-overlay/signals-conflict-analyst.webp"
      alt="Analyst holding a tablet beside monitors full of charts in a dark room"
    />
  );
}
