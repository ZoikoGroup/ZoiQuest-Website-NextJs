import ImageCardGrid from "./ImageCardGrid";

const IMG = "/images/cmos-growth-leaders/";
const ICON = "/images/cmos-growth-leaders/icons/";

/** Section 9 — Who it's for (The leadership table) */
export default function Audience() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="Who it's for"
      title="The leadership table"
      cardHeightClass="min-h-[352px]"
      items={[
        {
          icon: `${ICON}audience-cmo.svg`,
          title: "CMOs & VPs Growth",
          text: (
            <>
              A defensible view of where
              <br className="hidden sm:inline" /> discovery is heading.
            </>
          ),
          image: `${IMG}audience-cmo-growth.png`,
          alt: "CMOs and VPs of growth",
        },
        {
          icon: `${ICON}audience-seo.svg`,
          title: "Heads of SEO",
          text: (
            <>
              Explain shifts in channel terms
              <br className="hidden sm:inline" /> leaders follow.
            </>
          ),
          image: `${IMG}audience-heads-of-seo.png`,
          alt: "Heads of SEO",
        },
        {
          icon: `${ICON}audience-brand.svg`,
          title: "Brand & comms",
          text: (
            <>
              Are we cited, absent or
              <br className="hidden sm:inline" /> misrepresented in AI?
            </>
          ),
          image: `${IMG}audience-brand-comms.png`,
          alt: "Brand and communications",
        },
        {
          icon: `${ICON}audience-finance.svg`,
          title: "Finance & strategy",
          text: (
            <>
              Where causality and ROI need
              <br className="hidden sm:inline" /> separate proof.
            </>
          ),
          image: `${IMG}audience-finance-strategy.png`,
          alt: "Finance and strategy",
        },
      ]}
    />
  );
}
