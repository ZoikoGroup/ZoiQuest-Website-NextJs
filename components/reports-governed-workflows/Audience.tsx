import { ImageCardSection } from "@/components/ai-visibility/parts";
import { TrendUpIcon } from "@/components/competitor-benchmarking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChartBarsIcon } from "@/components/prompt-research/icons";
import { BriefcaseIcon } from "@/components/rank-tracking/icons";
import { SearchIcon } from "@/components/technical-site-audits/icons";

const D = "/images/reports-governed-workflows/";

/** Section 11 — Who it's for (one capability, different jobs) */
export default function Audience() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="One capability, different jobs"
      items={[
        { Icon: TrendUpIcon, title: "CMO & growth leaders", text: "Rely on figures with their source, freshness and caveats.", image: `${D}audience-cmo-growth.webp`, alt: "Leadership team standing together in an office" },
        { Icon: SearchIcon, title: "SEO / AEO / GEO", text: "See which observations changed, and why, with evidence.", image: `${D}audience-seo-aeo-geo.webp`, alt: "Letter blocks spelling SEO on a laptop" },
        { Icon: BriefcaseIcon, title: "Agency leads", text: "Keep client revisions and approvals cleanly separate.", image: `${D}audience-agency-leads.webp`, alt: "Agency team in a seated discussion" },
        { Icon: ChartBarsIcon, title: "Analysts & data leads", text: "Reproduce and compare with versioned lineage.", image: `${D}audience-analysts-data-leads.webp`, alt: "Analyst presenting charts to colleagues" },
      ]}
    />
  );
}
