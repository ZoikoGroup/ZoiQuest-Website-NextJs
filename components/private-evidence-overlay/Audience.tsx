import { ImageCardSection } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { DatabaseIcon, LockIcon, SearchIcon } from "@/components/technical-site-audits/icons";

const D = "/images/private-evidence-overlay/";

/** Section 10 — Who it's for (the people guarding the data) */
export default function Audience() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="The people guarding the data"
      items={[
        { Icon: DatabaseIcon, title: "Data & analytics", text: "Compare private and public responsibly.", image: `${D}audience-data-analytics.webp`, alt: "Woman holding a laptop in front of a large analytics dashboard" },
        { Icon: ShieldCheckIcon, title: "Security / CISO", text: "Confirm no cross-tenant exposure.", image: `${D}audience-security-ciso.webp`, alt: "Padlock resting on a laptop keyboard under blue light" },
        { Icon: LockIcon, title: "Privacy & data-rights", text: "Separate ownership, license and consent.", image: `${D}audience-privacy-data-rights.webp`, alt: "Person reviewing data on a laptop in a dark room" },
        { Icon: SearchIcon, title: "SEO / AI-search analysts", text: "See confidence and contradictory signals clearly.", image: `${D}audience-seo-ai-search-analysts.webp`, alt: "Team discussing charts on a wall screen in an office" },
      ]}
    />
  );
}
