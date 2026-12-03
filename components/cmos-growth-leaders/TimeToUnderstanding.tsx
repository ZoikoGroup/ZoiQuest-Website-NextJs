import SplitSection from "./SplitSection";

/** Section 7 — Fast, but honest (Shorten time-to-understanding — without hiding uncertainty) */
export default function TimeToUnderstanding() {
  return (
    <SplitSection
      bg="tint"
      eyebrow="Fast, but honest"
      lines={[
        "Shorten time-to-",
        "understanding — without",
        "hiding uncertainty",
      ]}
      intro={
        <>
          Leaders don&apos;t have time to assemble the picture by hand.
          <br className="hidden md:inline" /> ZoiQuest is designed to get you to
          clarity quickly, while
          <br className="hidden md:inline" /> keeping confidence and limits
          visible — speed that doesn&apos;t
          <br className="hidden md:inline" /> become overconfidence.
        </>
      }
      points={[
        "The picture assembled for you, with its evidence.",
        "Uncertainty on display, not buried.",
        "Clarity that survives scrutiny.",
      ]}
      image="/images/cmos-growth-leaders/split-time-to-understanding.png"
      alt="Shorten time to understanding"
      imageSide="left"
    />
  );
}
