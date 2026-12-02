import ImageCardGrid from "./ImageCardGrid";

const IMG = "/images/growing-businesses/";
const ICON = "/images/growing-businesses/icons/";

/** Section 5 — What it helps you answer (The questions owners actually ask) */
export default function QuestionsAnswered() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="What it helps you answer"
      title="The questions owners actually ask"
      cardHeightClass="min-h-[355px]"
      items={[
        {
          icon: `${ICON}answer-start.svg`,
          title: "Where should we start?",
          text: "Find one realistic priority, not everything at once.",
          image: `${IMG}answer-where-to-start.webp`,
          alt: "Business owner planning priorities at a desk",
        },
        {
          icon: `${ICON}answer-searching.svg`,
          title: "What are customers searching?",
          text: "Explore intents and questions in plain terms.",
          image: `${IMG}answer-what-customers-search.webp`,
          alt: "Team researching customer search queries",
        },
        {
          icon: `${ICON}answer-show-up.svg`,
          title: "Where do we show up?",
          text: "Understand search, local and AI surfaces separately.",
          image: `${IMG}answer-where-we-show-up.webp`,
          alt: "Local storefront showing visibility across surfaces",
        },
        {
          icon: `${ICON}answer-realistic-win.svg`,
          title: "What's one realistic win?",
          text: "Pick a step you can actually act on.",
          image: `${IMG}answer-one-realistic-win.webp`,
          alt: "Colleagues celebrating a practical milestone",
        },
      ]}
    />
  );
}
