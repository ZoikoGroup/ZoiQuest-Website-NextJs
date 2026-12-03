import IconCardGrid from "@/components/commerce-paid-signals/IconCardGrid";
import { MapPinIcon } from "@/components/international-local-seo-v2/icons";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { ClockIcon, GlobeIcon } from "@/components/rank-tracking/icons";
import { LayersIcon, SearchIcon } from "@/components/technical-site-audits/icons";

/** Section 3 — The boundaries that matter (what defines every observation) */
export default function Boundaries() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="The boundaries that matter"
      title="Five things that define every observation"
      intro="Hold these apart, and a group view stays honest. Blur them, and the roll-up lies."
      items={[
        { Icon: LayersIcon, title: "Brand / entity", text: "Which brand or legal entity it belongs to." },
        { Icon: GlobeIcon, title: "Digital property", text: "The specific domain or site observed." },
        { Icon: MapPinIcon, title: "Territory", text: "The market — a distinct dimension." },
        { Icon: SearchIcon, title: "Source surface", text: "Search or AI surface in scope." },
        { Icon: ClockIcon, title: "Collection period", text: "When it was observed, disclosed." },
        { Icon: TranslateIcon, title: "Language", text: "Query language, separate from market." },
      ]}
    />
  );
}
