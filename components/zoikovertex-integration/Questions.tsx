import { ImageCardSection } from "@/components/ai-visibility/parts";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { RouteIcon } from "@/components/technical-site-audits/icons";

const D = "/images/zoikovertex-integration/";

/** Section 5 — What it helps you answer (the questions integration raises) */
export default function Questions() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="The questions integration raises"
      items={[
        { Icon: RouteIcon, title: "How does insight become action?", text: "Through a gated, reviewed handoff.", image: `${D}questions-insight-to-action.webp`, alt: "Hand ticking off a handwritten checklist in a notebook" },
        { Icon: FileSearchIcon, title: "What authority flows over?", text: "A scoped request — topic, source, context.", image: `${D}questions-what-authority-flows.webp`, alt: "Laptop screen showing an analytics dashboard with charts" },
        { Icon: ShieldCheckIcon, title: "Can I connect safely?", text: "No cross-tenant or cross-brand exposure.", image: `${D}questions-connect-safely.webp`, alt: "Server racks with neatly cabled network equipment" },
        { Icon: RouteIcon, title: "Is it reversible?", text: "Grants can be revoked; nothing is locked in.", image: `${D}questions-is-it-reversible.webp`, alt: "Hands arranging printed charts and a tablet on a wooden desk" },
      ]}
    />
  );
}
