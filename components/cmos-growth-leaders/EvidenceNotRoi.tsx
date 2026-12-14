import SplitSection from "./SplitSection";

/** Section 3 — The honest line (Evidence for decisions — not audited ROI) */
export default function EvidenceNotRoi() {
  return (
    <SplitSection
      bg="white"
      eyebrow="The honest line"
      lines={["Evidence for decisions —", "not audited ROI"]}
      intro={
        <>
          Estimated demand, AI mentions and competitive trends are
          <br className="hidden md:inline" /> decision inputs, not financial
          returns. ZoiQuest won&apos;t dress a
          <br className="hidden md:inline" /> signal up as a cost- justified,
          causal outcome — that needs
          <br className="hidden md:inline" /> separate, sanctioned validation.
        </>
      }
      points={[
        "Signals are inputs to a decision, not ROI.",
        "Causality and incrementality are validated separately.",
        "No estimate presented as an audited financial return.",
      ]}
      image="/images/cmos-growth-leaders/split-evidence-not-roi.png"
      alt="Evidence is not audited ROI"
      imageSide="left"
    />
  );
}
