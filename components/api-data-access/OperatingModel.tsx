import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 2 — The operating model (access is authorized, not open) */
export default function OperatingModel() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The operating model"
      lines={["Access is authorized, not", "open"]}
      intro="Reading data out of ZoiQuest isn't a single key that unlocks everything. It's a set of independent gates — any one of which can say no — so a credential alone never implies access to a given object."
      points={[
        "Each gate is verified independently, per request.",
        "Public visibility is never authenticated access.",
        "Deny-by-default: unspecified means denied.",
      ]}
      image="/images/api-data-access/operating-model-access-authorized.webp"
      alt="Person in a white shirt and green sweater typing on a laptop"
    />
  );
}
