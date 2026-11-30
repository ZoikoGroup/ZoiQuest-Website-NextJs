import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 3 — Paid, honestly (observed presence is not spend) */
export default function PaidHonestly() {
  return (
    <SplitFeature
      eyebrow="Paid, honestly"
      lines={["Observed presence is not", "spend"]}
      intro="From public observation we can see that a sponsored placement appeared — not what it cost, what was budgeted, or what it converted. Those require authorized account access."
      points={[
        "No CPC, budget, reach or conversions from public views.",
        "Account-scoped metrics need permission and a source.",
        "Attribution needs an approved model, not an assumption.",
      ]}
      image="/images/commerce-paid-signals/paid-presence-not-spend.webp"
      alt="Two people reviewing a form on a desktop monitor"
    />
  );
}
