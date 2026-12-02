import ImageCardGrid from "./ImageCardGrid";

const IMG = "/images/growing-businesses/";
const ICON = "/images/growing-businesses/icons/";

/** Section 11 — Who it's for (Small teams, real jobs) */
export default function Audience() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="Who it's for"
      title="Small teams, real jobs"
      cardHeightClass="min-h-[349px]"
      items={[
        {
          icon: `${ICON}audience-founders.svg`,
          title: "Founders & owners",
          text: "Start where time and budget are limited.",
          image: `${IMG}audience-founders-owners.webp`,
          alt: "Founders and owners reviewing priorities",
        },
        {
          icon: `${ICON}audience-solo-marketers.svg`,
          title: "Solo marketers",
          text: "See visibility across search and AI answers, simply.",
          image: `${IMG}audience-solo-marketers.webp`,
          alt: "Solo marketer analyzing search and AI visibility",
        },
        {
          icon: `${ICON}audience-local-businesses.svg`,
          title: "Local businesses",
          text: "Understand local discovery — without listing promises.",
          image: `${IMG}audience-local-businesses.webp`,
          alt: "Local business storefront",
        },
        {
          icon: `${ICON}audience-small-ecommerce.svg`,
          title: "Small e-commerce",
          text: "Research product discovery, organic and paid kept apart.",
          image: `${IMG}audience-small-ecommerce.webp`,
          alt: "Small e-commerce product research",
        },
      ]}
    />
  );
}
