import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 6 — Opt in, deliberately (nothing is connected by default) */
export default function OptIn() {
  return (
    <SplitFeature
      imageSide="left"
      eyebrow="Opt in, deliberately"
      lines={["Nothing is connected by", "default"]}
      intro={"There's no silent coupling, no \"connected account,\" no data flowing between products until you explicitly grant it. The safe default is separate — and you can keep it that way indefinitely."}
      points={[
        "No default data or entitlement sharing.",
        "No one-click automation of real-world actions.",
        "Deny-by-default until an explicit grant.",
      ]}
      image="/images/zoikovertex-integration/opt-in-nothing-connected-by-default.webp"
      alt="Person holding a phone while working on a laptop in a café"
    />
  );
}
