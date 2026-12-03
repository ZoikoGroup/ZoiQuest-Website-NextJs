import { ImageCardSection } from "@/components/ai-visibility/parts";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { DatabaseIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const D = "/images/api-data-access/";

/** Section 11 — Who it's for (the people who review access) */
export default function Audience() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="The people who review access"
      items={[
        { Icon: DatabaseIcon, title: "Data & architecture", text: "Read evidence in a governed, versioned way.", image: `${D}audience-data-architecture.webp`, alt: "Team gathered around a table reviewing charts together" },
        { Icon: LockIcon, title: "Security & identity", text: "See the per-request chain and deny-by-default.", image: `${D}audience-security-identity.webp`, alt: "Hands holding a phone and a padlock card over planning documents" },
        { Icon: FileSearchIcon, title: "Privacy, legal & procurement", text: "License, purpose, retention and sharing limits.", image: `${D}audience-privacy-legal-procurement.webp`, alt: "Padlock resting on a closed laptop" },
        { Icon: RouteIcon, title: "Developers", text: "Understand how scope travels into code.", image: `${D}audience-developers.webp`, alt: "Close-up of source code on a dark screen" },
      ]}
    />
  );
}
