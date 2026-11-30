import SplitFeature from "@/components/content-opportunities/SplitFeature";

/** Section 5 — Governed workflow (roles and approvals that don't cross) */
export default function GovernedWorkflow() {
  return (
    <SplitFeature
      eyebrow="Governed workflow"
      lines={["Roles and approvals that", "don't cross"]}
      intro="Authoring, reviewing and approving are separate responsibilities with separate permissions — and client and tenant boundaries never leak across workspaces."
      points={[
        "Author, reviewer and approver are distinct roles.",
        "Permissions are scoped; revisions and approvals stay isolated.",
        "Nothing material ships without a human approval.",
      ]}
      image="/images/reports-governed-workflows/governed-workflow-roles.webp"
      alt="Colleagues in discussion over coffee and a laptop"
    />
  );
}
