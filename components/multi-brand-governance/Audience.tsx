import { ImageCardSection } from "@/components/ai-visibility/parts";
import { TrendUpIcon } from "@/components/competitor-benchmarking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { MapPinIcon } from "@/components/international-local-seo-v2/icons";
import { LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const D = "/images/multi-brand-governance/";

/** Section 10 — Who it's for (the people governing the portfolio) */
export default function Audience() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="The people governing the portfolio"
      items={[
        { Icon: TrendUpIcon, title: "Group CMO / VP Growth", text: "A defensible group story, brand context intact.", image: `${D}audience-group-cmo.webp`, alt: "Executive in a suit standing with arms crossed" },
        { Icon: MapPinIcon, title: "Brand & regional directors", text: "See exactly what defines each observation.", image: `${D}audience-brand-regional-directors.webp`, alt: "Bright modern office lounge with seating" },
        { Icon: LockIcon, title: "Security & privacy", text: "Proposed controls, confirmed with real evidence.", image: `${D}audience-security-privacy.webp`, alt: "Person using a phone beside a laptop" },
        { Icon: RouteIcon, title: "M&A & brand strategy", text: "Reconcile identity across rebrands and deals.", image: `${D}audience-ma-brand-strategy.webp`, alt: "Laptop showing an analytics dashboard" },
      ]}
    />
  );
}
