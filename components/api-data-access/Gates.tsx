import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { GlobeIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { BadgeCheckIcon, GridIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 3 — Independent gates (seven checks, every one of them required) */
export default function Gates() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Independent gates"
      title="Seven checks, every one of them required"
      intro="A request has to pass all of these. They're distinct concepts — not one login that covers everything."
      items={[
        { Icon: GlobeIcon, title: "Public visibility", text: "Being marketed is not being authorized." },
        { Icon: BadgeCheckIcon, title: "Entitlement", text: "Your plan actually includes this." },
        { Icon: LockIcon, title: "Valid credential", text: "A current, verified credential." },
        { Icon: FileSearchIcon, title: "Source license", text: "The underlying dataset permits this use." },
        { Icon: RouteIcon, title: "Purpose restriction", text: "The stated purpose is allowed." },
        { Icon: GridIcon, title: "Object-level access", text: "Rights to this specific object." },
        { Icon: ShieldCheckIcon, title: "Tenant membership", text: "You belong to the tenant in scope." },
      ]}
    />
  );
}
