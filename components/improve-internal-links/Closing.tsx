import { FaqSection } from "@/components/prioritize-content/Faq";
import { PhotoCta } from "@/components/prioritize-content/ui";
import { IMG } from "./Hero";

const FAQS = [
  {
    question: "What is an internal link?",
    answer:
      "A link between two pages on the same site. A useful internal link helps visitors discover relevant material; search systems may also use crawlable links to discover URLs.",
  },
  {
    question: "How do I find pages that may need more internal links?",
    answer:
      "Start from a stated sample of your site and look for pages that few contextual links point to, or weak paths between genuinely related content. A page missing from a partial crawl is labeled “not in the sample,” not declared an orphan.",
  },
  {
    question: "Should every page have lots of internal links?",
    answer:
      "No. The goal is reader value, not link volume. Fewer, better links beat many weak ones, and adding links everywhere reduces clarity rather than improving it.",
  },
  {
    question: "What anchor text should I use?",
    answer:
      "Concise words that describe the destination, inside a real sentence. Avoid vague text like “click here,” keyword-stuffed anchors, and repeating the same anchor to inflate perceived benefit.",
  },
  {
    question: "Can internal links guarantee better Google rankings?",
    answer:
      "No. Linking supports discovery, but it doesn’t guarantee rankings — and being crawlable is not the same as being indexed.",
  },
  {
    question: "Does ZoiQuest edit my site automatically?",
    answer:
      "No. ZoiQuest recommends; an editor reviews and approves every change. Any change to your CMS, or any governed execution in ZoikoVertex, is a separate step with its own verified permissions.",
  },
];

/** Section 16 — Questions, answered plainly (FAQ) */
export function Faq() {
  return <FaqSection title="Improve internal links — FAQ" items={FAQS} idPrefix="iil-faq" />;
}

/** Section 17 — Next step (closing CTA) */
export function Cta() {
  return (
    <PhotoCta
      image={`${IMG}/cta-laptop-typing.webp`}
      lines={["See how internal-link guidance is", "being designed"]}
      text={[
        "A demo is an evaluation conversation about the method — not a live crawl or a",
        "ranking engine. We’ll walk through the link taxonomy, the eligibility checks and the",
        "editorial approval step.",
      ]}
      secondary={{ href: "#method", label: "Read the method" }}
    />
  );
}
