import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 3 — The critical distinction ("public" is not "public domain") */
export default function CriticalDistinction() {
  return (
    <SplitFeature
      imageSide="left"
      eyebrow="The critical distinction"
      lines={["\"Public\" is not \"public", "domain\" — and yours isn't", "free to reuse"]}
      intro="A rights-qualified public observation isn't automatically free to copy or redistribute, and the evidence your organization provides isn't automatically licensed for wider re-use. Access, data rights, entitlements and consent are separate decisions."
      points={[
        "Public-rights-qualified ≠ public domain.",
        "Providing evidence ≠ licensing it for reuse.",
        "Each right is decided on its own.",
      ]}
      image="/images/private-evidence-overlay/critical-distinction-public-not-public-domain.webp"
      alt="Laptop on a desk showing a network dashboard in a softly lit room"
    />
  );
}
