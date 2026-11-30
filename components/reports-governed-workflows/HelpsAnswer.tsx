import { ImageCardSection } from "@/components/ai-visibility/parts";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { MergeIcon } from "@/components/content-opportunities/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { PulseIcon } from "@/components/rank-tracking/icons";
import { NodesIcon } from "@/components/technical-site-audits/icons";

const D = "/images/reports-governed-workflows/";

/** Section 4 — What it helps you answer (reporting leaders can trust) */
export default function HelpsAnswer() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="Reporting leaders can trust"
      items={[
        { Icon: FileSearchIcon, title: "Can I rely on the figures?", text: "See source, freshness and caveats on every number.", image: `${D}helps-rely-on-figures.webp`, alt: "Colleagues reviewing figures together at a desk" },
        { Icon: PulseIcon, title: "What changed, and why?", text: "Trace method, scope and evidence behind a shift.", image: `${D}helps-what-changed.webp`, alt: "Laptop showing charts on a desk" },
        { Icon: NodesIcon, title: "How do approvals stay separate?", text: "Non-crossing author, reviewer and approver roles.", image: `${D}helps-approvals-separate.webp`, alt: "Hands holding a clipboard with a bar chart beside a laptop" },
        { Icon: MergeIcon, title: "Are results reproducible?", text: "Versioned datasets, definitions and snapshots.", image: `${D}helps-reproducible.webp`, alt: "Laptop showing a report dashboard on a wooden table" },
      ]}
    />
  );
}
