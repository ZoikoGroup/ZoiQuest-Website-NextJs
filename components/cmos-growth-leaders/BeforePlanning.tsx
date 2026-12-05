import ImageCardGrid from "./ImageCardGrid";

const IMG = "/images/cmos-growth-leaders/";
const ICON = "/images/cmos-growth-leaders/icons/";

/** Section 4 — What it helps you answer (Before the next planning meeting) */
export default function BeforePlanning() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="What it helps you answer"
      title="Before the next planning meeting"
      cardHeightClass="min-h-[348px]"
      items={[
        {
          icon: `${ICON}answer-investigate.svg`,
          title: "Where to investigate first?",
          text: (
            <>
              Opportunity framing before budget
              <br className="hidden sm:inline" /> moves.
            </>
          ),
          image: `${IMG}answer-investigate.png`,
          alt: "Where to investigate",
        },
        {
          icon: `${ICON}answer-ai-presence.svg`,
          title: "Are we in AI answers?",
          text: (
            <>
              Mention, citation and accuracy,
              <br className="hidden sm:inline" /> distinctly.
            </>
          ),
          image: `${IMG}answer-ai-presence.png`,
          alt: "AI answer presence",
        },
        {
          icon: `${ICON}answer-why-moved.svg`,
          title: "Why did it move?",
          text: (
            <>
              Trace evidence behind a change,
              <br className="hidden sm:inline" /> with limits.
            </>
          ),
          image: `${IMG}answer-why-moved.png`,
          alt: "Why did it move",
        },
        {
          icon: `${ICON}answer-board.svg`,
          title: "What do we tell the board?",
          text: "A credible, shareable explanation.",
          image: `${IMG}answer-board.png`,
          alt: "What to tell the board",
        },
      ]}
    />
  );
}
