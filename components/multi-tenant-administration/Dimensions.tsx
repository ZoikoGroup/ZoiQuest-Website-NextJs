import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { BuildingIcon, GlobeIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GridIcon, LayersIcon, LockIcon } from "@/components/technical-site-audits/icons";

/** Section 3 — Not one mapping (these are different dimensions) */
export default function Dimensions() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Not one mapping"
      title="These are different dimensions — don't assume they line up"
      intro="A tenant is not a brand; a workspace is not a market; a billing country is not a data-residency region. No automatic one-to-one mapping is inferred."
      items={[
        { Icon: BuildingIcon, title: "Organization", text: "The legal company — the top-level account." },
        { Icon: ShieldCheckIcon, title: "Tenant", text: "An isolated security and data boundary." },
        { Icon: GridIcon, title: "Workspace", text: "A collaboration scope, with its own roles." },
        { Icon: LayersIcon, title: "Brand", text: "A brand identity you measure — not a tenant." },
        { Icon: GlobeIcon, title: "Country & language", text: "Market and language, each distinct." },
        { Icon: LockIcon, title: "Billing & residency", text: "Where you pay vs where data may live." },
      ]}
    />
  );
}
