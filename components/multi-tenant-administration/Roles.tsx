import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { CheckCircleIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { FileEditIcon, ListOrderedIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 8 — Accountable roles (separation of duties, by design) */
export default function Roles() {
  return (
    <IconCardGrid
      eyebrow="Accountable roles"
      title="Separation of duties, by design"
      intro="A conceptual role model; actual IAM is confirmed with product and security documentation."
      items={[
        { Icon: FileEditIcon, title: "Author", text: "Prepares work within a workspace." },
        { Icon: CheckCircleIcon, title: "Reviewer", text: "Checks before anything is shared." },
        { Icon: ShieldCheckIcon, title: "Approver", text: "Signs off consequential actions." },
        { Icon: LockIcon, title: "Admin", text: "Governs roles — not a bypass of checks." },
        { Icon: RouteIcon, title: "Non-crossing scope", text: "Roles don't span unrelated tenants." },
        { Icon: ListOrderedIcon, title: "Least privilege", text: "Only the access a task requires." },
      ]}
    />
  );
}
