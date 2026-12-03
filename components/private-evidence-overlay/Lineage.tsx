import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { ClockIcon } from "@/components/rank-tracking/icons";
import { DatabaseIcon, GaugeIcon, LockIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 7 — Evidence lineage (where every signal came from) */
export default function Lineage() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="Evidence lineage"
      title="Where every signal came from"
      intro="Public and private alike, each observation carries its lineage — so a combined view can always be unpicked."
      items={[
        { Icon: DatabaseIcon, title: "Source family", text: "Public signal or private evidence, labelled." },
        { Icon: ClockIcon, title: "Collection period", text: "When it was gathered, disclosed." },
        { Icon: RouteIcon, title: "Transformations", text: "What was done to it along the way." },
        { Icon: FileSearchIcon, title: "Provenance", text: "A traceable path to the origin." },
        { Icon: GaugeIcon, title: "Confidence", text: "How certain the observation is." },
        { Icon: LockIcon, title: "Rights", text: "The permissions attached to it." },
      ]}
    />
  );
}
