import { ImageCardSection } from "@/components/ai-visibility/parts";
import { TrendUpIcon } from "@/components/competitor-benchmarking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { BuildingIcon } from "@/components/rank-tracking/icons";
import { BadgeCheckIcon } from "@/components/technical-site-audits/icons";
import { ShoppingBagIcon } from "./icons";

const D = "/images/commerce-paid-signals/";

/** Section 13 — Who it's for (one capability, different jobs) */
export default function Audience() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="One capability, different jobs"
      items={[
        { Icon: TrendUpIcon, title: "Growth & CMO", text: "See how organic, free and paid visibility relate — separately.", image: `${D}audience-growth-cmo.webp`, alt: "Hand pointing at a growth chart on a laptop" },
        { Icon: ShoppingBagIcon, title: "Ecommerce & merchandising", text: "Read availability and discovery with eligibility caveats.", image: `${D}audience-ecommerce-merchandising.webp`, alt: "Laptop showing a product page among shipping boxes" },
        { Icon: BadgeCheckIcon, title: "Paid media analysts", text: "Know which observations need account permission.", image: `${D}audience-paid-media-analysts.webp`, alt: "Colleagues discussing results on a tablet" },
        { Icon: BuildingIcon, title: "Agencies & enterprise", text: "Compare clients and markets with isolation and gates.", image: `${D}audience-agencies-enterprise.webp`, alt: "Business team meeting in a bright atrium" },
      ]}
    />
  );
}
