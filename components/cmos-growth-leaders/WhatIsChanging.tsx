import SplitSection from "./SplitSection";

/** Section 1 — The executive question (What is changing across search and AI discovery?) */
export default function WhatIsChanging() {
  return (
    <SplitSection
      bg="white"
      eyebrow="The executive question"
      lines={["What is changing across", "search and AI discovery?"]}
      intro={
        <>
          Discovery is moving from ranked links to AI answers, and the
          <br className="hidden md:inline" /> ground shifts under your plans.
          Leaders need to see that
          <br className="hidden md:inline" /> change clearly — with its evidence
          and its limits — before
          <br className="hidden md:inline" /> committing budget or people.
        </>
      }
      points={[
        "Search and AI visibility in one connected view.",
        "Market and competitor context, responsibly framed.",
        "The shift explained — not a vanity trend line.",
      ]}
      image="/images/cmos-growth-leaders/split-what-is-changing.png"
      alt="What is changing across discovery"
      imageSide="right"
    />
  );
}
