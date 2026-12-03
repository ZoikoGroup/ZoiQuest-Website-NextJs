import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 2 — The operating model (one organization, many workspaces) */
export default function OperatingModel() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The operating model"
      lines={["One organization, many", "workspaces — no blurred", "lines"]}
      intro="Groups run many teams, brands and clients in one place. The job of a tenancy model is to let them collaborate where intended, and stay fully separate everywhere else — by design, not by convention."
      points={[
        "Collaboration where it's granted; isolation everywhere else.",
        "Boundaries enforced, not merely displayed.",
        "Governance you can explain before you configure.",
      ]}
      image="/images/multi-tenant-administration/operating-model-many-workspaces.webp"
      alt="Person holding a laptop showing a dashboard during a team workshop"
    />
  );
}
