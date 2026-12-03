import { ImageCardSection } from "@/components/ai-visibility/parts";
import { TrendUpIcon } from "@/components/competitor-benchmarking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChartBarsIcon } from "@/components/prompt-research/icons";
import { CheckCircleIcon } from "@/components/rank-tracking/icons";
import { SearchIcon } from "@/components/technical-site-audits/icons";

const D = "/images/organic-paid-coordination/";

/** Section 10 — Who it's for (the people balancing channels) */
export default function Audience() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="The people balancing channels"
      items={[
        { Icon: TrendUpIcon, title: "CMO / growth", text: "Where organic and paid reinforce or conflict.", image: `${D}audience-cmo-growth.webp`, alt: "Executive in a suit standing with arms crossed" },
        { Icon: SearchIcon, title: "SEO / AEO leads", text: "Unpaid search and AI presence, kept distinct.", image: `${D}audience-seo-aeo-leads.webp`, alt: "Person at a laptop showing an SEO performance screen" },
        { Icon: CheckCircleIcon, title: "Paid media leads", text: "Ad signals read with organic context, honestly.", image: `${D}audience-paid-media-leads.webp`, alt: "Woman at a point-of-sale terminal in a bright office" },
        { Icon: ChartBarsIcon, title: "Marketing analysts", text: "Compare without misusing denominators.", image: `${D}audience-marketing-analysts.webp`, alt: "Hands holding a printed report beside a laptop with charts" },
      ]}
    />
  );
}
