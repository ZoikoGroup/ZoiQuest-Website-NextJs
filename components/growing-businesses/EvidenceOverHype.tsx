import SplitSection from "./SplitSection";

/** Section 6 — No snake oil (Evidence over hype — especially for small teams) */
export default function EvidenceOverHype() {
  return (
    <SplitSection
      bg="white"
      imageSide="left"
      eyebrow="No snake oil"
      lines={["Evidence over hype —", "especially for small teams"]}
      intro={
        'Growing businesses get sold magic beans. ZoiQuest won\'t. No instant free audit, no "guaranteed #1," no invented growth percentage — just honest signals and realistic next steps.'
      }
      points={[
        "No free scan that pressures you into a decision.",
        "No ranking or AI-mention guarantees.",
        "No fabricated growth or revenue claims.",
      ]}
      image="/images/growing-businesses/evidence-over-hype.webp"
      alt="Evidence over hype"
    />
  );
}
