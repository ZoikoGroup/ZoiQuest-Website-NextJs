import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { BadgeCheckIcon, ListOrderedIcon, LockIcon, NodesIcon } from "@/components/technical-site-audits/icons";

/** Section 11 — Procurement & evaluation (a straightforward commercial review) */
export default function Procurement() {
  return (
    <IconCardGrid
      eyebrow="Procurement & evaluation"
      title="A straightforward commercial review"
      intro="What a qualification and review typically covers — with no invented prices, SLAs or contract terms on this page."
      items={[
        { Icon: BadgeCheckIcon, title: "Qualification", text: "Fit against your governance, brands and markets." },
        { Icon: ShieldCheckIcon, title: "Security review", text: "Documentation shared under the right agreements." },
        { Icon: LockIcon, title: "Data processing", text: "DPA and privacy terms reviewed with legal." },
        { Icon: FileSearchIcon, title: "Methodology review", text: "How signals are defined, scoped and limited." },
        { Icon: NodesIcon, title: "Commercial terms", text: "Scoped to your entities — confirmed, not guessed." },
        { Icon: ListOrderedIcon, title: "Rollout", text: "A staged, staffed onboarding plan." },
      ]}
    />
  );
}
