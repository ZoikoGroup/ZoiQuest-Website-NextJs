import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 2 — The operating model (two products, one deliberate boundary) */
export default function OperatingModel() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The operating model"
      lines={["Two products, one", "deliberate boundary"]}
      intro="ZoiQuest is discovery intelligence. ZoikoVertex is marketing execution. They are separate products — separate subscriptions, entitlements and data rights — connected only when you decide to connect them."
      points={[
        "Independent subscriptions and contracts.",
        "No automatic data or entitlement sharing.",
        "Each useful entirely on its own.",
      ]}
      image="/images/zoikovertex-integration/operating-model-two-products.webp"
      alt="Two colleagues working together at a laptop in a sunlit office"
    />
  );
}
