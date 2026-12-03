import { ImageCardSection } from "@/components/ai-visibility/parts";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CompareIcon } from "@/components/rank-tracking/icons";
import { GridIcon, ListOrderedIcon } from "@/components/technical-site-audits/icons";

const D = "/images/organic-paid-coordination/";

/** Section 5 — What it helps you answer (the questions coordination raises) */
export default function Questions() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="The questions coordination raises"
      items={[
        { Icon: CompareIcon, title: "Reinforce or conflict?", text: "See where organic and paid pull together — or apart.", image: `${D}questions-reinforce-or-conflict.webp`, alt: "Two colleagues discussing charts on a laptop in a café" },
        { Icon: GridIcon, title: "Organic, paid, or both?", text: "Which topics warrant which channel.", image: `${D}questions-organic-paid-or-both.webp`, alt: "Person working on a laptop showing a process diagram" },
        { Icon: ListOrderedIcon, title: "Are we double-counting?", text: "Keep units separate; avoid false totals.", image: `${D}questions-double-counting.webp`, alt: "Hands sorting tax forms beside a calculator" },
        { Icon: FileSearchIcon, title: "Observed or modeled?", text: "Know what's measured vs estimated.", image: `${D}questions-observed-or-modeled.webp`, alt: "Laptop showing a bar chart report on a desk" },
      ]}
    />
  );
}
