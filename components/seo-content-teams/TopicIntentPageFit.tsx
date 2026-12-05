import SplitSection from "./SplitSection";

/** Section 6 — Evaluate it properly (Topic, intent and page fit then a human) */
export default function TopicIntentPageFit() {
  return (
    <SplitSection
      bg="white"
      eyebrow="Evaluate it properly"
      lines={["Topic, intent and page fit", "then a human"]}
      intro={
        <>
          A content opportunity is weighed on the topic group it belongs
          <br className="hidden md:inline" /> to, the intent it serves and
          whether an existing page already
          <br className="hidden md:inline" /> fits — and then an editor decides.
          ZoiQuest doesn&apos;t write or
          <br className="hidden md:inline" /> publish for you.
        </>
      }
      points={[
        "Topic-group and intent evaluated together.",
        "Page-fit checked before suggesting new content.",
        "Editorial review before anything ships.",
      ]}
      image="/images/seo-content-teams/split-topic-intent-pagefit.png"
      alt="Topic, intent and page fit"
      imageSide="left"
    />
  );
}
