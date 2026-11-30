import { SparklesIcon } from "@/components/ai-visibility/icons";
import { ImageCardSection } from "@/components/ai-visibility/parts";
import { BuildingIcon } from "@/components/rank-tracking/icons";
import { FileEditIcon, SearchIcon } from "@/components/technical-site-audits/icons";

const D = "/images/content-opportunities/";

/** Section 12 — Who it's for (one capability, different jobs) */
export default function Audience() {
  return (
    <ImageCardSection
      eyebrow="Who it's for"
      title="One capability, different jobs"
      items={[
        { Icon: SearchIcon, title: "SEO strategists", text: "Turn topic and page signals into a prioritized brief.", image: `${D}audience-seo-strategists.webp`, alt: "Strategist marking up a printed report" },
        { Icon: FileEditIcon, title: "Content editors", text: "See update, consolidate and create — not forced new content.", image: `${D}audience-content-editors.webp`, alt: "Colleagues handing over documents across a desk" },
        { Icon: SparklesIcon, title: "AEO / GEO specialists", text: "Use AI-answer context without a citation promise.", image: `${D}audience-aeo-geo-specialists.webp`, alt: "Specialist smiling while sorting documents at a desk" },
        { Icon: BuildingIcon, title: "Enterprise marketers", text: "Respect brand, market, workspace and approval boundaries.", image: `${D}audience-enterprise-marketers.webp`, alt: "Glass office towers seen from street level" },
      ]}
    />
  );
}
