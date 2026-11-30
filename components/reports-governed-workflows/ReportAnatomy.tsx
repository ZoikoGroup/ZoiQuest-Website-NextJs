import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { ClockIcon } from "@/components/rank-tracking/icons";
import { BadgeCheckIcon, CompassIcon, FileEditIcon, GridIcon, LockIcon } from "@/components/technical-site-audits/icons";

/** Section 3 — Report anatomy (a report is a scoped evidence product) */
export default function ReportAnatomy() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Report anatomy"
      title="A report is a scoped evidence product"
      intro="Not a dashboard of numbers — every report carries what it means and where it came from."
      items={[
        { Icon: FileEditIcon, title: "Definition", text: "What the report is, and who it's for." },
        { Icon: GridIcon, title: "Data scope", text: "Entities, markets and surfaces included." },
        { Icon: ClockIcon, title: "Observation period", text: "When it was observed, with timestamps." },
        { Icon: LockIcon, title: "Source rights", text: "What's licensed, and permitted use." },
        { Icon: CompassIcon, title: "Caveats", text: "Known uncertainty and limitations." },
        { Icon: BadgeCheckIcon, title: "Method version", text: "The exact method and definitions used." },
      ]}
    />
  );
}
