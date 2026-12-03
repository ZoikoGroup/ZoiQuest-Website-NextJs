import { SparklesIcon } from "@/components/ai-visibility/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { CheckCircleIcon, CompareIcon } from "@/components/rank-tracking/icons";
import { FileEditIcon, ListOrderedIcon, SearchIcon } from "@/components/technical-site-audits/icons";

/** Section 9 — Channel roles (when each channel earns its place) */
export default function ChannelRoles() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Channel roles"
      title="When each channel earns its place"
      intro="A conceptual way to think about roles — evidence-led, reviewed by a person, never automated spending."
      items={[
        { Icon: SearchIcon, title: "Organic for durability", text: "Lasting presence on intents you can own." },
        { Icon: CheckCircleIcon, title: "Paid for reach & speed", text: "Immediate, controllable exposure where it pays." },
        { Icon: SparklesIcon, title: "AI for emerging demand", text: "Presence as discovery shifts to answers." },
        { Icon: CompareIcon, title: "Both for contested topics", text: "Where competition is fierce and intent is high." },
        { Icon: FileEditIcon, title: "Content decides", text: "Editorial review, not automatic keyword spend." },
        { Icon: ListOrderedIcon, title: "Priority by evidence", text: "Where the signals actually point." },
      ]}
    />
  );
}
