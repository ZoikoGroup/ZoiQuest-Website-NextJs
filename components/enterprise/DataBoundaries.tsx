import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 6 — Data boundaries (separation and isolation, by design) */
export default function DataBoundaries() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="Data boundaries"
      lines={["Separation and isolation,", "by design"]}
      intro="Public content, tenant data and cached observations are intended to stay separate, with source rights respected and entitlement checks on the server — not the client."
      points={[
        "Public, tenant and cache separation by design.",
        "Source rights and licensing respected throughout.",
        "Server-side entitlement and tenant checks.",
      ]}
      image="/images/enterprise/data-separation-isolation.webp"
      alt="Person working on a laptop while holding a phone"
    />
  );
}
