import { FaqSection } from "@/components/prioritize-content/Faq";
import { PhotoCta } from "@/components/prioritize-content/ui";
import { IMG } from "./Hero";

const FAQS = [
  {
    question: "What is audience demand?",
    answer:
      "Needs or interests observable through qualified evidence. Each source — search interest, owned-property queries, AI questions, first-party research — measures a different part of the picture.",
  },
  {
    question: "Can a rising trend tell me how many people searched?",
    answer:
      "No. A normalized interest index is relative popularity scaled against itself. It shows direction, not a number of people or searches.",
  },
  {
    question: "Are Search Console impressions total market demand?",
    answer:
      "No. Impressions and clicks describe a verified property you own. They show how that property was seen, not total category demand.",
  },
  {
    question: "Can observed AI questions reveal what every user asks?",
    answer:
      "No. Observed AI questions are themes in a documented prompt sample. They aren’t everyone’s questions or a measure of population frequency.",
  },
  {
    question: "Does a growing topic mean a new article will rank?",
    answer:
      "No. A growing topic says something about interest, not about where a page will rank. Rising demand doesn’t guarantee visibility.",
  },
  {
    question: "Do you use private customer data by default?",
    answer:
      "No. First-party interest is used only under consent, with a stated purpose and the rights to use it.",
  },
  {
    question: "What if there isn’t enough data?",
    answer:
      "The view says “insufficient” rather than showing a confident zero, and the gap stays visible instead of being smoothed over.",
  },
];

/** Section 15 — Questions, answered plainly (FAQ) */
export function Faq() {
  return <FaqSection tint title="Understand audience demand — FAQ" items={FAQS} idPrefix="uad-faq" />;
}

/** Section 16 — Evaluate ZoiQuest (closing CTA) */
export function Cta() {
  return (
    <PhotoCta
      image={`${IMG}/cta-smiling-analyst.webp`}
      eyebrow="Evaluate ZoiQuest"
      lines={["See how audience demand is being", "approached"]}
      text={[
        "A demo is an evaluation conversation about the method — not a live",
        "analytics feed or a market-size number. We’ll walk through the",
        "signal families, intent classes and how observed and modeled data",
        "are kept distinct.",
      ]}
      secondary={{ href: "/#data-methodology", label: "See Coverage & Freshness" }}
    />
  );
}
