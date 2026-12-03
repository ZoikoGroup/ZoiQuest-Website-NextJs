import { MessageIcon, SparklesIcon } from "@/components/ai-visibility/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { ClockIcon, GlobeIcon } from "@/components/rank-tracking/icons";
import { LockIcon } from "@/components/technical-site-audits/icons";

/** Section 6 — Question & context (what frames every observation) */
export default function Context() {
  return (
    <IconCardGrid
      eyebrow="Question & context"
      title="What frames every observation"
      intro="An AI observation only means something with its context attached."
      items={[
        { Icon: MessageIcon, title: "Prompt topic", text: "The question or intent that was asked." },
        { Icon: GlobeIcon, title: "Country", text: "The market of the question, kept distinct." },
        { Icon: TranslateIcon, title: "Language", text: "Input and output language, separately." },
        { Icon: SparklesIcon, title: "Surface", text: "The answer surface observed — never “all models”." },
        { Icon: ClockIcon, title: "Observation window", text: "When it was sampled; volatility disclosed." },
        { Icon: LockIcon, title: "Source rights", text: "Only rights-qualified observation is used." },
      ]}
    />
  );
}
