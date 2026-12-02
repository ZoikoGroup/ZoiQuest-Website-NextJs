import ImageCardGrid from "./ImageCardGrid";

const IMG = "/images/challenge-agencies-consultancies/";
const ICON = "/images/challenge-agencies-consultancies/icons/";

/** Section 5 — What it helps you answer (The questions client teams face) */
export default function QuestionsAnswered() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="What it helps you answer"
      title="The questions client teams face"
      cardHeightClass="min-h-[363px]"
      items={[
        {
          icon: `${ICON}questions-separate.svg`,
          title: "Can we keep clients separate?",
          text: "Evaluate engagements without mixing data.",
          image: `${IMG}questions-keep-separate.webp`,
          alt: "Keeping client engagements separate",
        },
        {
          icon: `${ICON}questions-frame.svg`,
          title: "Can we frame per client?",
          text: "Set source, market and method for each.",
          image: `${IMG}questions-frame-per-client.webp`,
          alt: "Framing search research per client",
        },
        {
          icon: `${ICON}questions-compare.svg`,
          title: "Can we compare safely?",
          text: "Avoid incompatible cross-client rankings.",
          image: `${IMG}questions-compare-safely.webp`,
          alt: "Comparing client observations safely",
        },
        {
          icon: `${ICON}questions-communicate.svg`,
          title: "Can we communicate clearly?",
          text: "Turn evidence into client-ready findings.",
          image: `${IMG}questions-communicate-clearly.webp`,
          alt: "Communicating client-ready findings clearly",
        },
      ]}
    />
  );
}
