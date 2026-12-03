import { QuoteIcon, SparklesIcon } from "@/components/ai-visibility/icons";
import { ImageCardSection } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CheckCircleIcon } from "@/components/rank-tracking/icons";
import { FileEditIcon } from "@/components/technical-site-audits/icons";

const D = "/images/ai-answer-discoverability/";

/** Section 5 — What it helps you answer (the questions AI discovery raises) */
export default function Questions() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="The questions AI discovery raises"
      items={[
        { Icon: SparklesIcon, title: "Are we in AI answers?", text: "See observed presence across sampled answers.", image: `${D}questions-are-we-in-ai-answers.webp`, alt: "Hands typing on a laptop beside a latte on a wooden table" },
        { Icon: QuoteIcon, title: "Mentioned or cited?", text: "Tell a passing mention from a linked source.", image: `${D}questions-mentioned-or-cited.webp`, alt: "Finger pointing at text on a laptop screen" },
        { Icon: CheckCircleIcon, title: "Is the answer accurate?", text: "Flag misleading or ambiguous characterizations.", image: `${D}questions-is-answer-accurate.webp`, alt: "Person reviewing text on a laptop at a white desk" },
        { Icon: FileEditIcon, title: "Where should we improve?", text: "See evidence-based, reviewable opportunities.", image: `${D}questions-where-to-improve.webp`, alt: "Person working on a laptop at a kitchen table" },
      ]}
    />
  );
}
