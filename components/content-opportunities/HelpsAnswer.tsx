import { MessageIcon } from "@/components/ai-visibility/icons";
import { ImageCardSection } from "@/components/ai-visibility/parts";
import { PulseIcon } from "@/components/rank-tracking/icons";
import { LightbulbIcon } from "@/components/technical-site-audits/icons";
import { MergeIcon } from "./icons";

const D = "/images/content-opportunities/";

/** Section 2 — What it helps you answer (where should content go next?) */
export default function HelpsAnswer() {
  return (
    <ImageCardSection
      eyebrow="What it helps you answer"
      title="Where should content go next?"
      items={[
        { Icon: LightbulbIcon, title: "What topics are we missing?", text: "Spot gaps against demand and AI-answer context.", image: `${D}helps-missing-topics.webp`, alt: "Man reviewing printed pages beside a desktop monitor" },
        { Icon: PulseIcon, title: "Which pages need a refresh?", text: "Surface dated or slipping content to review.", image: `${D}helps-pages-to-refresh.webp`, alt: "Hands reviewing a printed document beside a laptop" },
        { Icon: MessageIcon, title: "What goes unanswered?", text: "Find questions your content doesn't yet address.", image: `${D}helps-unanswered-questions.webp`, alt: "Man reading a document in an open-plan office" },
        { Icon: MergeIcon, title: "Where to consolidate?", text: "Spot overlapping pages splitting the same intent.", image: `${D}helps-where-to-consolidate.webp`, alt: "Hand sorting through a stack of papers" },
      ]}
    />
  );
}
