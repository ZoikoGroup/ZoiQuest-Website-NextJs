import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 7 — Where it connects (overlap lives in topics, not totals) */
export default function Overlap() {
  return (
    <SplitFeature
      eyebrow="Where it connects"
      lines={["Overlap lives in topics, not", "totals"]}
      intro="The useful connection is a shared question or cohort appearing across channels — a topic you rank for, are mentioned for, list under and advertise on. Alignment there is insight; adding the numbers is not."
      points={[
        "Topic and cohort alignment across channels.",
        "Spot gaps where one channel is absent.",
        "Never a combined “conversions” or “reach” figure.",
      ]}
      image="/images/organic-paid-coordination/overlap-topics-not-totals.webp"
      alt="Two colleagues discussing a dashboard on a laptop in a café"
    />
  );
}
