import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { CheckCircleIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { FileEditIcon, GridIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 9 — Commercials (separate on purpose) */
export default function Commercials() {
  return (
    <IconCardGrid
      eyebrow="Commercials"
      title="Separate on purpose"
      intro="No bundle is assumed; integration entitlement is its own, confirmed line — with no invented pricing here."
      items={[
        { Icon: FileEditIcon, title: "Separate subscriptions", text: "ZoiQuest and ZoikoVertex are bought independently." },
        { Icon: CheckCircleIcon, title: "Integration entitlement", text: "Its own, explicitly enabled line." },
        { Icon: LockIcon, title: "No unified billing", text: "No cross-billing by default." },
        { Icon: ShieldCheckIcon, title: "Distinct contracts", text: "Terms and rights stay separate." },
        { Icon: GridIcon, title: "Tenancy preserved", text: "Scopes don't cross tenants or brands." },
        { Icon: RouteIcon, title: "Confirmed with sales", text: "Specifics via a staffed conversation." },
      ]}
    />
  );
}
