import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { BriefcaseIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GridIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 9 — Isolation (one tenant never sees another's evidence) */
export default function Isolation() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Isolation"
      title="One tenant never sees another's evidence"
      intro="Isolation design goals — proven with evidence, never asserted with a badge."
      items={[
        { Icon: ShieldCheckIcon, title: "Tenant isolation", text: "No cross-tenant data or derived results." },
        { Icon: GridIcon, title: "Workspace scope", text: "Grants don't spill across workspaces." },
        { Icon: BriefcaseIcon, title: "Client separation", text: "No default sharing across clients or brands." },
        { Icon: RouteIcon, title: "No derived leakage", text: "Aggregates can't reveal another tenant." },
        { Icon: FileSearchIcon, title: "Proof on request", text: "Isolation evidence, under agreement." },
        { Icon: LockIcon, title: "Permission grants", text: "Sharing is an explicit, separate decision." },
      ]}
    />
  );
}
