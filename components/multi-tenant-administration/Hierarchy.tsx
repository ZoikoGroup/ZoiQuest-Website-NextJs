import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { UsersIcon } from "@/components/international-local-seo-v2/icons";
import { BuildingIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GridIcon, LayersIcon, ListOrderedIcon } from "@/components/technical-site-audits/icons";

/** Section 7 — How it nests (a hierarchy you can reason about) */
export default function Hierarchy() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="How it nests"
      title="A hierarchy you can reason about"
      intro="Structure for accountability; dimensions for precision — each level with a clear purpose."
      items={[
        { Icon: BuildingIcon, title: "Organization", text: "Owns tenants; sets top-level policy." },
        { Icon: ShieldCheckIcon, title: "Tenant", text: "The isolation boundary for data and identity." },
        { Icon: GridIcon, title: "Workspace", text: "Where a team or client actually works." },
        { Icon: UsersIcon, title: "Roles", text: "Who can view, edit, approve or export." },
        { Icon: LayersIcon, title: "Brands & markets", text: "Dimensions measured within a workspace." },
        { Icon: ListOrderedIcon, title: "Audit", text: "A record of consequential actions." },
      ]}
    />
  );
}
