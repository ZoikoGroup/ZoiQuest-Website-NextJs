import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { MapPinIcon } from "@/components/international-local-seo-v2/icons";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { BuildingIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GridIcon, LayersIcon } from "@/components/technical-site-audits/icons";

/** Section 6 — How it nests (a hierarchy, with dimensions across it) */
export default function Hierarchy() {
  return (
    <IconCardGrid
      eyebrow="How it nests"
      title="A hierarchy, with dimensions across it"
      intro="Structure holds the portfolio together; dimensions keep each observation precise."
      items={[
        { Icon: BuildingIcon, title: "Organization", text: "The group as a whole." },
        { Icon: ShieldCheckIcon, title: "Tenant", text: "An isolated data boundary within it." },
        { Icon: GridIcon, title: "Workspace", text: "A team's working area, with roles." },
        { Icon: LayersIcon, title: "Brand & entity", text: "The brands and entities you measure." },
        { Icon: MapPinIcon, title: "Territory", text: "A cross-cutting market dimension." },
        { Icon: TranslateIcon, title: "Language", text: "A cross-cutting language dimension." },
      ]}
    />
  );
}
