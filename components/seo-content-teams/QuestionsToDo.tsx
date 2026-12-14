import ImageCardGrid from "./ImageCardGrid";

const IMG = "/images/seo-content-teams/";
const ICON = "/images/seo-content-teams/icons/";

/** Section 4 — What it helps you answer (The questions on your to-do list) */
export default function QuestionsToDo() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="What it helps you answer"
      title="The questions on your to-do list"
      cardHeightClass="min-h-[381px]"
      titleMinHeightClass="min-h-[42px]"
      items={[
        {
          icon: `${ICON}answer-intent.svg`,
          titleKey: "What intent are we missing?",
          title: (
            <>
              What intent are we
              <br />
              missing?
            </>
          ),
          text: (
            <>
              Find questions your content
              <br className="hidden sm:inline" /> doesn&apos;t answer.
            </>
          ),
          image: `${IMG}answer-intent-missing.png`,
          alt: "Intent we're missing",
        },
        {
          icon: `${ICON}answer-visible.svg`,
          titleKey: "Why aren't we visible?",
          title: "Why aren't we visible?",
          text: (
            <>
              Diagnose across search and AI
              <br className="hidden sm:inline" /> surfaces.
            </>
          ),
          image: `${IMG}answer-why-not-visible.png`,
          alt: "Why not visible",
        },
        {
          icon: `${ICON}answer-write.svg`,
          titleKey: "Write, update or merge?",
          title: "Write, update or merge?",
          text: (
            <>
              Decide the right action, with
              <br className="hidden sm:inline" /> evidence.
            </>
          ),
          image: `${IMG}answer-write-or-update.png`,
          alt: "Write or update",
        },
        {
          icon: `${ICON}answer-technical.svg`,
          titleKey: "Technical or content?",
          title: "Technical or content?",
          text: (
            <>
              Tell a site-health issue from a
              <br className="hidden sm:inline" /> content gap.
            </>
          ),
          image: `${IMG}answer-technical-or-content.png`,
          alt: "Technical or content",
        },
      ]}
    />
  );
}
