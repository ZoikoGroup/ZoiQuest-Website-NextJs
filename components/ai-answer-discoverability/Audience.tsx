import { ImageCardSection } from "@/components/ai-visibility/parts";
import { TrendUpIcon } from "@/components/competitor-benchmarking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { FileEditIcon, SearchIcon } from "@/components/technical-site-audits/icons";

const D = "/images/ai-answer-discoverability/";

/** Section 10 — Who it's for (the people facing AI discovery) */
export default function Audience() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="The people facing AI discovery"
      items={[
        { Icon: TrendUpIcon, title: "CMO / growth", text: "Does AI representation matter — and is it accurate?", image: `${D}audience-cmo-growth.webp`, alt: "Executive in a suit standing with arms crossed" },
        { Icon: SearchIcon, title: "SEO / AEO strategists", text: "Which prompts and sources support or omit you.", image: `${D}audience-seo-aeo-strategists.webp`, alt: "Laptop showing bar charts beside a coffee cup" },
        { Icon: FileEditIcon, title: "Content leads", text: "Evidence-based opportunities, with human approval.", image: `${D}audience-content-leads.webp`, alt: "Person working on a laptop in a dim room" },
        { Icon: ShieldCheckIcon, title: "Brand & reputation", text: "Catch inaccurate or misleading answers early.", image: `${D}audience-brand-reputation.webp`, alt: "Person browsing a product page on a laptop" },
      ]}
    />
  );
}
