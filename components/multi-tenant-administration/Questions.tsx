import { ImageCardSection } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CompareIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GridIcon, LockIcon } from "@/components/technical-site-audits/icons";

const D = "/images/multi-tenant-administration/";

/** Section 5 — What it helps you answer (the questions administrators ask) */
export default function Questions() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="The questions administrators ask"
      items={[
        { Icon: GridIcon, title: "Can we govern separate teams?", text: "Hierarchy and roles without data confusion.", image: `${D}questions-govern-separate-teams.webp`, alt: "Laptop showing a dashboard on a desk by a window" },
        { Icon: ShieldCheckIcon, title: "Are clients kept apart?", text: "Independently authorized, never shared.", image: `${D}questions-clients-apart.webp`, alt: "Two colleagues working on separate laptops at a table" },
        { Icon: LockIcon, title: "What enforces access?", text: "Server-side decisions, not UI visibility.", image: `${D}questions-what-enforces-access.webp`, alt: "Two people typing on laptops side by side" },
        { Icon: CompareIcon, title: "Can we compare appropriately?", text: "Separate rights, surfaces, markets and method.", image: `${D}questions-compare-appropriately.webp`, alt: "Two colleagues comparing figures beside a laptop" },
      ]}
    />
  );
}
