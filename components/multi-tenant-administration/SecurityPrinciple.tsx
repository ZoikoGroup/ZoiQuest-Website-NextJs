import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 4 — The security principle (visibility is not authorization) */
export default function SecurityPrinciple() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="The security principle"
      lines={["Visibility is not", "authorization"]}
      intro="A tenant switch in the interface, or a tenant ID in a request, is never an access grant. Every protected resource is meant to require an independently verified, server-derived authorization decision."
      points={[
        "Access decided on the server — not implied by the UI.",
        "Untrusted tenant IDs grant nothing on their own.",
        "Checks apply at object and export level.",
      ]}
      image="/images/multi-tenant-administration/security-visibility-not-authorization.webp"
      alt="Four colleagues reviewing a laptop together at a meeting table"
    />
  );
}
