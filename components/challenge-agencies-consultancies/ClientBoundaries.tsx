import SplitSection from "./SplitSection";

/** Section 3 — Boundaries by design (Separation is the whole point) */
export default function ClientBoundaries() {
  return (
    <SplitSection
      bg="tint"
      imageSide="left"
      eyebrow="Boundaries by design"
      lines={["Separation is the whole", "point"]}
      intro="Keeping engagements apart protects your clients and your reputation. Isolation is a core design objective — and the specifics are confirmed with real tenant-isolation documentation."
      points={[
        "Workspaces designed to keep clients separate.",
        "No private campaign data or client identity on public pages.",
        "Isolation evidence shared under the right agreements.",
      ]}
      image="/images/challenge-agencies-consultancies/client-boundaries-design.webp"
      alt="Client boundaries by design"
    />
  );
}
