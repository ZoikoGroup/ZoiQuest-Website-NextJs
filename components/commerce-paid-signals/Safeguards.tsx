import { ClockIcon, GlobeIcon } from "@/components/rank-tracking/icons";
import { GaugeIcon, GridIcon, LockIcon } from "@/components/technical-site-audits/icons";
import IconCardGrid from "./IconCardGrid";
import { ShoppingBagIcon } from "./icons";

/** Section 10 — Comparison safeguards (what must match before you compare) */
export default function Safeguards() {
  return (
    <IconCardGrid
      eyebrow="Comparison safeguards"
      title="What must match before you compare"
      intro="So two commerce figures are only compared when they genuinely can be."
      items={[
        { Icon: GlobeIcon, title: "Territory", text: "Same market and eligibility rules." },
        { Icon: ClockIcon, title: "Period & timezone", text: "Comparable windows, aligned to zone." },
        { Icon: ShoppingBagIcon, title: "Currency", text: "A common currency, or a disclosed conversion." },
        { Icon: GridIcon, title: "Network & surface", text: "The same surface and network in scope." },
        { Icon: GaugeIcon, title: "Denominator & model", text: "Same base and attribution model." },
        { Icon: LockIcon, title: "Rights", text: "Only rights-cleared, scoped observation." },
      ]}
    />
  );
}
