import ImageCardGrid from "./ImageCardGrid";

const IMG = "/images/challenge-agencies-consultancies/";
const ICON = "/images/challenge-agencies-consultancies/icons/";

/** Section 11 — Who it's for (Across the agency) */
export default function Audience() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="Who it's for"
      title="Across the agency"
      cardHeightClass="min-h-[349px]"
      items={[
        {
          icon: `${ICON}audience-principals.svg`,
          title: "Principals & partners",
          text: "Evaluate many engagements without mixing clients.",
          image: `${IMG}audience-principals-partners.webp`,
          alt: "Agency principals and partners",
        },
        {
          icon: `${ICON}audience-client-services.svg`,
          title: "Client services",
          text: "Communicate research clearly, with evidence.",
          image: `${IMG}audience-client-services.webp`,
          alt: "Client services team communicating research",
        },
        {
          icon: `${ICON}audience-seo-leads.svg`,
          title: "SEO leads",
          text: "Understand signals per market and site.",
          image: `${IMG}audience-seo-leads.webp`,
          alt: "SEO lead reviewing signals per market",
        },
        {
          icon: `${ICON}audience-analysts.svg`,
          title: "Analysts",
          text: "Keep observations comparable — or flag when they aren't.",
          image: `${IMG}audience-analysts.webp`,
          alt: "Analysts reviewing comparable observations",
        },
      ]}
    />
  );
}
