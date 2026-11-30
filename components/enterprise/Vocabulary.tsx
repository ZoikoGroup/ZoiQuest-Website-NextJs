import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { BuildingIcon, GlobeIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GridIcon, LayersIcon } from "@/components/technical-site-audits/icons";

/** Section 3 — Speak the same language (organization, tenant, workspace, brand) */
export default function Vocabulary() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Speak the same language"
      title="Organization, tenant, workspace, brand — not the same"
      intro="Enterprise governance starts with clear words. These nest and relate, and we keep them distinct."
      items={[
        { Icon: BuildingIcon, title: "Organization", text: "Your company as a whole — the top-level account." },
        { Icon: ShieldCheckIcon, title: "Tenant", text: "An isolated data boundary within the organization." },
        { Icon: GridIcon, title: "Workspace", text: "A working area for a team, with its own roles." },
        { Icon: LayersIcon, title: "Brand", text: "A brand or property you measure and compare." },
        { Icon: GlobeIcon, title: "Market", text: "A country or region — a distinct dimension." },
        { Icon: TranslateIcon, title: "Language", text: "Interface and query language, kept separate." },
      ]}
    />
  );
}
