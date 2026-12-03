import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { MergeIcon } from "@/components/content-opportunities/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { ClockIcon, GlobeIcon } from "@/components/rank-tracking/icons";
import { NodesIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 7 — Rights travel with the data (not every dataset can be processed the same way) */
export default function RightsTravel() {
  return (
    <IconCardGrid
      eyebrow="Rights travel with the data"
      title="Not every dataset can be processed the same way"
      intro={`Each provider dataset carries its own limits — so "can I export or combine this?" has a real answer, per source.`}
      items={[
        { Icon: FileSearchIcon, title: "License", text: "What the source permits, specifically." },
        { Icon: RouteIcon, title: "Purpose", text: "The use it may be processed for." },
        { Icon: ClockIcon, title: "Retention", text: "How long it may be kept." },
        { Icon: GlobeIcon, title: "Location", text: "Where it may be stored or processed." },
        { Icon: NodesIcon, title: "Onward sharing", text: "Whether it can leave, and to whom." },
        { Icon: MergeIcon, title: "Combination", text: "Whether sources may be joined." },
      ]}
    />
  );
}
