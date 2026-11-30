import { ImageCardSection } from "@/components/ai-visibility/parts";
import { TrendUpIcon } from "@/components/competitor-benchmarking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { DatabaseIcon, LockIcon, SearchIcon } from "@/components/technical-site-audits/icons";

const D = "/images/enterprise/";

/** Section 12 — Who it's for (built around enterprise roles) */
export default function Audience() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="Built around enterprise roles"
      items={[
        { Icon: TrendUpIcon, title: "CMO / VP Growth", text: "Support many brands and markets without flattening nuance.", image: `${D}audience-cmo-vp-growth.webp`, alt: "Executive presenting a growth chart to colleagues" },
        { Icon: SearchIcon, title: "Search & AI leaders", text: "Connect findings and keep them comparable.", image: `${D}audience-search-ai-leaders.webp`, alt: "Leadership team standing together with arms crossed" },
        { Icon: DatabaseIcon, title: "Data & IT architects", text: "Review boundaries, interfaces and integration governance.", image: `${D}audience-data-it-architects.webp`, alt: "Two engineers reviewing work at a desk with monitors" },
        { Icon: LockIcon, title: "Security, privacy & legal", text: "Evidence-gated claims and a clear documentation path.", image: `${D}audience-security-privacy-legal.webp`, alt: "Digital padlock shield over a laptop keyboard" },
      ]}
    />
  );
}
