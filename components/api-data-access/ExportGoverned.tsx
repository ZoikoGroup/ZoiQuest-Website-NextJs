import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 9 — Leaving the platform (export respects the same gates) */
export default function ExportGoverned() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Leaving the platform"
      lines={["Export respects the same", "gates"]}
      intro="Getting data out isn't a shortcut around the rules. An export passes the same license, purpose and object checks as viewing — and is a governed, audited action, not a quiet bulk dump."
      points={[
        "Export honors license, purpose and object scope.",
        "It's recorded as a consequential action.",
        "No bypass of the per-request chain.",
      ]}
      image="/images/api-data-access/export-respects-gates.webp"
      alt="Hands typing on a laptop at a bright desk beside a plant"
    />
  );
}
