import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 5 — Know the boundary (some issues are SEO, others are ad spend) */
export default function Boundary() {
  return (
    <SplitFeature
      imageSide="left"
      eyebrow="Know the boundary"
      lines={["Some issues are SEO,", "others are ad spend"]}
      intro="Product markup and organic eligibility are content and SEO questions. Bids, budgets and campaign settings are paid-media questions. ZoiQuest keeps the boundary explicit so the right team acts."
      points={[
        "Merchant and product markup sit on the organic side.",
        "Sponsored placement behavior sits on the paid side.",
        "We never silently blend the two into one metric.",
      ]}
      image="/images/commerce-paid-signals/boundary-seo-vs-ad-spend.webp"
      alt="Laptop with a glowing SEO graphic and circuit lines"
    />
  );
}
