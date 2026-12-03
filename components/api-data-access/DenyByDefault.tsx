import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 5 — The default matters (deny by default, allow by evidence) */
export default function DenyByDefault() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="The default matters"
      lines={["Deny by default, allow by", "evidence"]}
      intro="The safe default is no. Access is granted only when every independent check explicitly passes — and a visible resource, a guessed name or an untrusted identifier never changes that."
      points={[
        "Unspecified access is denied, not assumed.",
        "Guessed or enumerated names resolve to nothing.",
        "Independently verifiable at each step.",
      ]}
      image="/images/api-data-access/deny-by-default-laptop.webp"
      alt="Close-up of hands typing on a laptop keyboard"
    />
  );
}
