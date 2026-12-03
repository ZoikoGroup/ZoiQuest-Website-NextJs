import { ImageCardSection } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CompareIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { LockIcon } from "@/components/technical-site-audits/icons";

const D = "/images/private-evidence-overlay/";

/** Section 5 — What it helps you answer (the questions data leaders ask) */
export default function Questions() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="The questions data leaders ask"
      items={[
        { Icon: CompareIcon, title: "Compare private with public?", text: "Responsibly, with sources kept distinct.", image: `${D}questions-compare-private-public.webp`, alt: "Person typing on a laptop overlaid with streams of data" },
        { Icon: LockIcon, title: "Who can authorize use?", text: "Ownership, license and consent, separately.", image: `${D}questions-who-authorizes-use.webp`, alt: "Hands typing on a laptop showing a bar chart" },
        { Icon: ShieldCheckIcon, title: "Can tenants see each other?", text: "No — isolation is a design goal, proven.", image: `${D}questions-tenant-isolation.webp`, alt: "Businessman holding a laptop in front of a wall of figures" },
        { Icon: CompareIcon, title: "How are conflicts shown?", text: "Mismatches surfaced, not smoothed over.", image: `${D}questions-conflicts-shown.webp`, alt: "Printed line chart on a wooden desk beside a ruler and pens" },
      ]}
    />
  );
}
