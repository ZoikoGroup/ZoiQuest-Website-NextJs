import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { CompareIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { ListOrderedIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 10 — Downstream boundaries (permissions are meant to travel — conditionally) */
export default function Downstream() {
  return (
    <IconCardGrid
      eyebrow="Downstream boundaries"
      title="Permissions are meant to travel — conditionally"
      intro="Where APIs and cross-product actions exist, scope should be validated downstream, across a versioned boundary. Described here as intended design, not shipped endpoints."
      items={[
        { Icon: RouteIcon, title: "Scope validation", text: "Downstream calls re-check authorization." },
        { Icon: FileSearchIcon, title: "Versioned boundary", text: "Cross-product contracts are explicit and versioned." },
        { Icon: LockIcon, title: "No implicit grant", text: "An upstream view never authorizes a write." },
        { Icon: CompareIcon, title: "ZoikoVertex handoff", text: "Separate authorization; no default grant." },
        { Icon: ListOrderedIcon, title: "Export controls", text: "Export is a governed, audited action." },
        { Icon: ShieldCheckIcon, title: "Conditional", text: "Availability depends on released documentation." },
      ]}
    />
  );
}
