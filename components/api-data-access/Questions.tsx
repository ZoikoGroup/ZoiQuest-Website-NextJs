import { ImageCardSection } from "@/components/ai-visibility/parts";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { LayersIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const D = "/images/api-data-access/";

/** Section 6 — What it helps you answer (the questions data & security teams ask) */
export default function Questions() {
  return (
    <ImageCardSection
      bg="tint"
      titleClassName={H2_FIT}
      eyebrow="What it helps you answer"
      title="The questions data & security teams ask"
      items={[
        { Icon: RouteIcon, title: "Can we read evidence in code?", text: "Governed, versioned access — as intended design.", image: `${D}questions-read-evidence-code.webp`, alt: "Close-up of source code on a dark screen" },
        { Icon: ShieldCheckIcon, title: "What gates a request?", text: "A per-request chain, deny by default.", image: `${D}questions-what-gates-request.webp`, alt: "Hands typing on a laptop in a dim room" },
        { Icon: FileSearchIcon, title: "Can this dataset be exported?", text: "Only within its license and purpose.", image: `${D}questions-dataset-exported.webp`, alt: "Person typing on a laptop by a window" },
        { Icon: LayersIcon, title: "Is access versioned?", text: "Stable schema and clear provenance.", image: `${D}questions-access-versioned.webp`, alt: "Streams of green code on a black background" },
      ]}
    />
  );
}
