import { LockIcon } from "@/components/technical-site-audits/icons";
import IconCardGrid from "./IconCardGrid";

/** Section 8 — Account-permission glossary (what needs authorized access) */
export default function Glossary() {
  return (
    <IconCardGrid
      eyebrow="Account-permission glossary"
      title="What needs authorized access"
      intro="These are only available with a connected, authorized account and a disclosed source — never derived from public observation."
      items={[
        { Icon: LockIcon, title: "Cost & CPC", text: "Account-scoped; not inferable from public views." },
        { Icon: LockIcon, title: "Budget & spend", text: "Requires authorized account data." },
        { Icon: LockIcon, title: "Clicks & reach", text: "Permissioned, with attribution caveats." },
        { Icon: LockIcon, title: "Conversions", text: "First-party evidence and approved model only." },
        { Icon: LockIcon, title: "Revenue / ROAS", text: "Authorized outcome data, never assumed." },
        { Icon: LockIcon, title: "Attribution", text: "An approved model — not a default assumption." },
      ]}
    />
  );
}
