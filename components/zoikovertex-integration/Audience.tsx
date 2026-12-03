import { ImageCardSection } from "@/components/ai-visibility/parts";
import { TrendUpIcon } from "@/components/competitor-benchmarking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { NodesIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const D = "/images/zoikovertex-integration/";

/** Section 10 — Who it's for (the people on both sides of the line) */
export default function Audience() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="Who it's for"
      title="The people on both sides of the line"
      items={[
        { Icon: TrendUpIcon, title: "CMO / growth", text: "See how insight leads to coordinated action.", image: `${D}audience-cmo-growth.webp`, alt: "Executive in a dark suit standing with arms crossed" },
        { Icon: NodesIcon, title: "ZoikoVertex operators", text: "Know exactly what authority arrives.", image: `${D}audience-zoikovertex-operators.webp`, alt: "Two people reviewing notes beside laptops on a desk" },
        { Icon: ShieldCheckIcon, title: "Enterprise admins", text: "Connect without exposing other tenants.", image: `${D}audience-enterprise-admins.webp`, alt: "Smiling man in a white t-shirt" },
        { Icon: RouteIcon, title: "Developers", text: "Understand the versioned, conditional phases.", image: `${D}audience-developers.webp`, alt: "Close-up of source code on a dark screen" },
      ]}
    />
  );
}
