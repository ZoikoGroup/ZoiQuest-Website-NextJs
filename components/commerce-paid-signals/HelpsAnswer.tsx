import { ImageCardSection } from "@/components/ai-visibility/parts";
import { MergeIcon } from "@/components/content-opportunities/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { GlobeIcon } from "@/components/rank-tracking/icons";
import { GridIcon, LockIcon } from "@/components/technical-site-audits/icons";

const D = "/images/commerce-paid-signals/";

/** Section 4 — What it helps you answer (where offers are encountered) */
export default function HelpsAnswer() {
  return (
    <ImageCardSection
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="Where offers are encountered"
      items={[
        { Icon: GridIcon, title: "Where do we appear?", text: "See presence across the four surfaces, separately.", image: `${D}helps-where-we-appear.webp`, alt: "Open sign hanging in a shop window" },
        { Icon: MergeIcon, title: "Paid or organic?", text: "Tell sponsored placements from unpaid results.", image: `${D}helps-paid-or-organic.webp`, alt: "Shop assistant using a point-of-sale tablet" },
        { Icon: GlobeIcon, title: "Which markets have free listings?", text: "See eligibility — never assume universal presence.", image: `${D}helps-free-listings-by-market.webp`, alt: "Person reviewing charts on clipboards" },
        { Icon: LockIcon, title: "What needs account access?", text: "Know which paid metrics require permission.", image: `${D}helps-account-access.webp`, alt: "Hands holding a payment card beside a laptop" },
      ]}
    />
  );
}
