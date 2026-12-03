import { ImageCardSection } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { BriefcaseIcon, BuildingIcon } from "@/components/rank-tracking/icons";
import { LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const D = "/images/multi-tenant-administration/";

/** Section 11 — Who it's for (the people who answer for it) */
export default function Audience() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="The people who answer for it"
      items={[
        { Icon: BuildingIcon, title: "Enterprise executives", text: "Govern brands and teams without data confusion.", image: `${D}audience-enterprise-executives.webp`, alt: "Executive in a suit standing with arms crossed" },
        { Icon: LockIcon, title: "Security & IAM leads", text: "Distinguish UI visibility from enforced authorization.", image: `${D}audience-security-iam-leads.webp`, alt: "Team gathered around a laptop in a bright office" },
        { Icon: BriefcaseIcon, title: "Agency account leads", text: "Keep independently authorized clients apart.", image: `${D}audience-agency-account-leads.webp`, alt: "Three colleagues looking closely at a laptop" },
        { Icon: RouteIcon, title: "Developers & integrators", text: "Understand how scope should travel downstream.", image: `${D}audience-developers-integrators.webp`, alt: "Close-up of source code on a dark screen" },
      ]}
    />
  );
}
