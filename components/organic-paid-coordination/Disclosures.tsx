import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { ClockIcon, GlobeIcon } from "@/components/rank-tracking/icons";
import { GaugeIcon, GridIcon, RouteIcon } from "@/components/technical-site-audits/icons";

/** Section 11 — Compare carefully (what must be disclosed before any comparison) */
export default function Disclosures() {
  return (
    <IconCardGrid
      eyebrow="Compare carefully"
      title="What must be disclosed before any comparison"
      intro="So two channel figures are only placed together when it's actually meaningful."
      items={[
        { Icon: GaugeIcon, title: "Units", text: "What each number measures, exactly." },
        { Icon: GlobeIcon, title: "Territory", text: "Same market and eligibility." },
        { Icon: ClockIcon, title: "Period", text: "Comparable windows, disclosed." },
        { Icon: GridIcon, title: "Denominator", text: "The base each figure is a share of." },
        { Icon: FileSearchIcon, title: "Quality & status", text: "Observed, modeled or unavailable." },
        { Icon: RouteIcon, title: "Attribution model", text: "Which model, with its caveats." },
      ]}
    />
  );
}
