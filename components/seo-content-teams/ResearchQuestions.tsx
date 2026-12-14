import SplitSection from "./SplitSection";

/** Section 1 — Start here (Research the questions people are trying to answer) */
export default function ResearchQuestions() {
  return (
    <SplitSection
      bg="white"
      eyebrow="Start here"
      lines={[
        "Research the questions",
        "people are trying to",
        "answer",
      ]}
      intro={
        <>
          Good content starts with a real question, not a keyword with a
          <br className="hidden md:inline" /> big number next to it. ZoiQuest is
          designed to help you
          <br className="hidden md:inline" /> understand intent first — then
          connect it to everything else.
        </>
      }
      points={[
        "Group questions by the intent behind them.",
        "See how wording and context change meaning.",
        "No invented volumes dressed up as demand.",
      ]}
      image="/images/seo-content-teams/split-research-questions.png"
      alt="Research the questions people ask"
      imageSide="right"
    />
  );
}
