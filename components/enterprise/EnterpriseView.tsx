import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 2 — The enterprise view (see across brands, markets and search surfaces) */
export default function EnterpriseView() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The enterprise view"
      lines={["See across brands,", "markets and search", "surfaces"]}
      intro="Large organizations don't have one audience, one market or one site. ZoiQuest is designed to hold brand, market, language and surface as distinct dimensions — so nuance survives the roll-up."
      points={[
        "Compare brands without collapsing them into one number.",
        "Keep markets and languages as separate, disclosed dimensions.",
        "Only compare like-for-like, with the scope visible.",
      ]}
      image="/images/enterprise/enterprise-view-brands-markets.webp"
      alt="Two people browsing an online shop on a tablet"
    />
  );
}
