import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { BuildingIcon, ClockIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { BadgeCheckIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 4 — Separate decisions (seven rights, none of them assumed) */
export default function Rights() {
  return (
    <IconCardGrid
      eyebrow="Separate decisions"
      title="Seven rights, none of them assumed"
      intro="Who may use evidence, and how, is never one blanket yes. Each of these is decided independently."
      items={[
        { Icon: BuildingIcon, title: "Ownership", text: "Whose evidence it is." },
        { Icon: FileSearchIcon, title: "License", text: "What uses are permitted." },
        { Icon: RouteIcon, title: "Lawful purpose", text: "The reason it may be processed." },
        { Icon: BadgeCheckIcon, title: "Consent", text: "Where consent is required, it's held." },
        { Icon: ShieldCheckIcon, title: "Confidentiality", text: "What must stay restricted." },
        { Icon: ClockIcon, title: "Retention", text: "How long it may be kept." },
      ]}
    />
  );
}
