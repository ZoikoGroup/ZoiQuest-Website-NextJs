import { FaqSection } from "@/components/prioritize-content/Faq";
import { PhotoCta } from "@/components/prioritize-content/ui";
import { IMG } from "./Hero";

const FAQS = [
  {
    question: "What is brand sentiment?",
    answer:
      "A description of evaluative opinions expressed in a defined, eligible source sample — not an objective measure of what all customers think.",
  },
  {
    question: "Is every brand mention a sentiment signal?",
    answer:
      "No. Many mentions are factual, neutral or unrelated to any opinion. A mention is evidence of presence; only an evaluative stance is a sentiment signal.",
  },
  {
    question: "Does an AI citation mean people like the brand?",
    answer:
      "No. An AI citation is a reference, not an endorsement — it isn’t evidence of approval or satisfaction.",
  },
  {
    question: "Can an algorithm always detect sarcasm?",
    answer:
      "No. Context-dependent language can be genuinely ambiguous. Machine inferences are badged, can abstain, and uncertain items are labeled as such rather than forced into a confident label.",
  },
  {
    question: "Can countries or languages be compared directly?",
    answer:
      "Only with caution. Classifier quality varies across languages and channels, so locales are compared only when the cohort and method genuinely align.",
  },
  {
    question: "What if a source is missing or restricted?",
    answer:
      "It is shown as missing or restricted, not silently dropped. The sample and its coverage are stated, so a gap is never read as a neutral or positive result.",
  },
  {
    question: "Does this page provide a live sentiment score?",
    answer:
      "No. This page explains a proposed method using synthetic specimens. It is not a live monitoring service, a classifier or a reputation score.",
  },
];

/** Section 16 — Questions, answered plainly (FAQ) */
export function Faq() {
  return <FaqSection title="Understand brand sentiment — FAQ" items={FAQS} idPrefix="ubs-faq" />;
}

/** Section 17 — Next step (closing CTA) */
export function Cta() {
  return (
    <PhotoCta
      image={`${IMG}/cta-analyst-thinking.webp`}
      lines={["See how brand sentiment is being", "approached"]}
      text={[
        "A demo is an evaluation conversation about the method — not a live",
        "monitoring service or a reputation score. We’ll walk through",
        "evidence types, the label taxonomy and responsible handling.",
      ]}
      secondary={{ href: "#method", label: "See the method" }}
    />
  );
}
