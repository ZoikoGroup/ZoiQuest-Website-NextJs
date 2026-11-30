import { ImageCardSection } from "@/components/ai-visibility/parts";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { GlobeIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { LayersIcon } from "@/components/technical-site-audits/icons";

const D = "/images/enterprise/";

/** Section 4 — Built for complexity (what complex organizations need) */
export default function Needs() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="Built for complexity"
      title="What complex organizations need"
      items={[
        { Icon: LayersIcon, title: "Many brands, one view", text: "Assess multiple brands with comparable methodology.", image: `${D}needs-many-brands.webp`, alt: "Hands reviewing printed brand reports on a desk" },
        { Icon: GlobeIcon, title: "Many markets, kept distinct", text: "Region and language as separate, disclosed dimensions.", image: `${D}needs-many-markets.webp`, alt: "Hand pointing at a global market map" },
        { Icon: ShieldCheckIcon, title: "Governance by design", text: "Roles, isolation and an audit trail — intended throughout.", image: `${D}needs-governance.webp`, alt: "Team reviewing colour-coded charts on a table" },
        { Icon: FileSearchIcon, title: "Buyer assurance", text: "Methodology, limits and a real human path to answers.", image: `${D}needs-buyer-assurance.webp`, alt: "Two people shaking hands across a sofa" },
      ]}
    />
  );
}
