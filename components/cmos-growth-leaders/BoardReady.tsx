import SplitSection from "./SplitSection";

/** Section 6 — For the room (Explanations you can take to the board) */
export default function BoardReady() {
  return (
    <SplitSection
      bg="white"
      eyebrow="For the room"
      lines={["Explanations you can take", "to the board"]}
      intro={
        <>
          Credible, shareable write-ups that carry their own evidence —
          <br className="hidden md:inline" /> so you present a defensible story,
          not a pile of screenshots,
          <br className="hidden md:inline" /> and can answer the hard follow-up
          questions.
        </>
      }
      points={[
        "Each claim shows its source, period and limits.",
        '"What changed and why," in plain language.',
        "No tenant data or unpublished reports exposed.",
      ]}
      image="/images/cmos-growth-leaders/split-board-ready.png"
      alt="Board-ready explanations"
      imageSide="right"
    />
  );
}
