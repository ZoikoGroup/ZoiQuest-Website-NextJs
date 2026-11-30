import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { MergeIcon } from "@/components/content-opportunities/icons";
import { ClockIcon } from "@/components/rank-tracking/icons";
import { DatabaseIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 7 — Reproducibility (the same inputs give the same report) */
export default function Reproducibility() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Reproducibility"
      title="The same inputs give the same report"
      intro="So results can be re-run, compared and defended — not quietly redefined underneath you."
      items={[
        { Icon: DatabaseIcon, title: "Versioned dataset", text: "The exact data snapshot used, pinned." },
        { Icon: FileSearchIcon, title: "Definition version", text: "Metric definitions, versioned and disclosed." },
        { Icon: RouteIcon, title: "Lineage", text: "From observation to figure, traceable." },
        { Icon: ClockIcon, title: "Snapshot time", text: "The moment the data was captured." },
        { Icon: MergeIcon, title: "Comparability gates", text: "\"Not comparable\" when inputs differ." },
        { Icon: LockIcon, title: "Rights", text: "Only rights-cleared data in a report." },
      ]}
    />
  );
}
