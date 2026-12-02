import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { CompareIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GridIcon, ListOrderedIcon, LockIcon } from "@/components/technical-site-audits/icons";

/** Section 9 — Govern the portfolio (consistent checks across every brand) */
export default function Governance() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Govern the portfolio"
      title="Consistent checks across every brand"
      intro="A conceptual governance model; actual controls are confirmed with product documentation."
      items={[
        { Icon: FileSearchIcon, title: "Method consistency", text: "The same definitions and scope rules everywhere." },
        { Icon: ShieldCheckIcon, title: "Policy & roles", text: "Who can view, edit and approve, per brand." },
        { Icon: ListOrderedIcon, title: "Decision trail", text: "What was decided across the group, and why." },
        { Icon: CompareIcon, title: "Scope controls", text: "Rollup rules that respect boundaries." },
        { Icon: GridIcon, title: "Client isolation", text: "Multi-brand never means cross-customer access." },
        { Icon: LockIcon, title: "Rights", text: "Source rights honored across the portfolio." },
      ]}
    />
  );
}
