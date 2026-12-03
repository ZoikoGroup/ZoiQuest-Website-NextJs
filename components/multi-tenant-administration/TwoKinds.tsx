import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 6 — Two kinds of data (public intelligence and tenant overlays stay separate) */
export default function TwoKinds() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="Two kinds of data"
      lines={["Public intelligence and", "tenant overlays stay", "separate"]}
      intro="Rights-qualified public discovery intelligence and your private tenant data are different things, with different rights. Licensed source rights, permission checks and provenance apply at the object and export level — not in bulk."
      points={[
        "Public, rights-qualified signals kept distinct from private overlays.",
        "Source rights and provenance travel with each object.",
        "Export respects the same permissions as viewing.",
      ]}
      image="/images/multi-tenant-administration/public-vs-tenant-overlays.webp"
      alt="Four colleagues reviewing notes and a laptop around a table"
    />
  );
}
