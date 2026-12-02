import { ImageCardSection } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CompareIcon } from "@/components/rank-tracking/icons";
import { GridIcon, ListOrderedIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const D = "/images/multi-brand-governance/";

/** Section 5 — What it helps you answer (the questions a brand portfolio raises) */
export default function Questions() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="The questions a brand portfolio raises"
      items={[
        { Icon: CompareIcon, title: "Can we tell a group story?", text: "Roll up without flattening the brands.", image: `${D}questions-group-story.webp`, alt: "Team reviewing a printed plan around a table" },
        { Icon: GridIcon, title: "What defines each figure?", text: "Brand, property, market, surface and period.", image: `${D}questions-what-defines-figure.webp`, alt: "Two colleagues looking at a tablet together" },
        { Icon: ListOrderedIcon, title: "Are brands comparable?", text: "Only like-for-like; divergence is flagged.", image: `${D}questions-brands-comparable.webp`, alt: "Line chart on paper beside a ruler and pens" },
        { Icon: RouteIcon, title: "What after a rebrand?", text: "Identity reconciled with time-bounded history.", image: `${D}questions-after-rebrand.webp`, alt: "Notebook with strategy sticky notes and a magnifying glass" },
      ]}
    />
  );
}
