import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 8 — Residency & privacy (confirmed with evidence) */
export default function Residency() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Residency & privacy"
      lines={["Residency and privacy,", "confirmed with evidence"]}
      intro="Specific regions, retention and privacy controls are described conditionally and confirmed with documentation — never promised on a marketing page as if already certified."
      points={[
        "Residency regions stated only where supported and proven.",
        "Privacy and retention summarized, with documents on request.",
        "No certification badge appears without real evidence.",
      ]}
      image="/images/enterprise/residency-privacy.webp"
      alt="Tall residential towers lit up at dusk"
    />
  );
}
