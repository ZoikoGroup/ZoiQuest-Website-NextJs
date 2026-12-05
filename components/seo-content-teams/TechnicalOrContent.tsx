import SplitSection from "./SplitSection";

/** Section 7 — Diagnose first (Is it a content gap, or a technical one?) */
export default function TechnicalOrContent() {
  return (
    <SplitSection
      bg="tint"
      eyebrow="Diagnose first"
      lines={["Is it a content gap, or a", "technical one?"]}
      intro={
        <>
          Writing more won&apos;t fix a crawl problem, and a perfect page
          <br className="hidden md:inline" /> can&apos;t rank if it can&apos;t be
          reached. ZoiQuest is designed to help
          <br className="hidden md:inline" /> you tell the two apart before you
          spend effort on the wrong
          <br className="hidden md:inline" /> one.
        </>
      }
      points={[
        "Separate crawl/index issues from content gaps.",
        "Route each to the right person.",
        "Evidence shown, with its limits.",
      ]}
      image="/images/seo-content-teams/split-technical-or-content.png"
      alt="Technical or content gap"
      imageSide="right"
    />
  );
}
