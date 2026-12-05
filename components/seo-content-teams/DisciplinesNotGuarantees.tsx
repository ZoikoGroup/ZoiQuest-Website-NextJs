import SplitSection from "./SplitSection";

/** Section 8 — Read it honestly (SEO, AEO and GEO are disciplines not guarantees) */
export default function DisciplinesNotGuarantees() {
  return (
    <SplitSection
      bg="white"
      eyebrow="Read it honestly"
      lines={["SEO, AEO and GEO are", "disciplines not guarantees"]}
      intro={
        <>
          Doing the work well improves your odds; it never guarantees a
          <br className="hidden md:inline" /> ranking or an AI-answer mention.
          ZoiQuest won&apos;t sell you
          <br className="hidden md:inline" /> special markup, a secret engine
          access, or a hack that lasts a
          <br className="hidden md:inline" /> week.
        </>
      }
      points={[
        "No guaranteed rankings or AI inclusion.",
        "No invented markup or preferred-engine access.",
        "Durable practice over short-lived tricks.",
      ]}
      image="/images/seo-content-teams/split-disciplines-not-guarantees.png"
      alt="Disciplines not guarantees"
      imageSide="left"
    />
  );
}
