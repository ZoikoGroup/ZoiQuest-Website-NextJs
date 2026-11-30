import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 6 — Decision register (every decision is recorded and reversible) */
export default function DecisionRegister() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Decision register"
      lines={["Every decision is recorded", "and reversible"]}
      intro="Who decided what, when, on which evidence and why — captured as an auditable trail. Decisions made in ZoiQuest can be reversed; nothing is quietly locked in."
      points={[
        "An audit trail links a decision to its evidence.",
        "Decisions in ZoiQuest are reversible by design.",
        "Accountability is visible, not implied.",
      ]}
      image="/images/reports-governed-workflows/decision-register-audit-trail.webp"
      alt="Team talking around a table with laptops and coffee"
    />
  );
}
