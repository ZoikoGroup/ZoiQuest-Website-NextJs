import { EdgeCardSection, STATE_COLORS } from "@/components/ai-visibility/parts";

/** Section 5 — Evidence chain (from an observed question to a reviewed brief) */
export default function EvidenceChain() {
  return (
    <EdgeCardSection
      bg="tint"
      eyebrow="Evidence chain"
      title="From an observed question to a reviewed brief"
      intro="Every opportunity carries the chain that produced it — so a person can trace and challenge it."
      items={[
        { title: "Observed question", text: "A real question or intent, in scope.", color: STATE_COLORS.teal },
        { title: "Topic cluster", text: "Grouped into a coherent theme.", color: "#1F7A78" },
        { title: "Hypothesis", text: "A proposed create / update / answer.", color: STATE_COLORS.cyan },
        { title: "Prioritize", text: "By evidence and business relevance.", color: STATE_COLORS.amber },
        { title: "Review", text: "A human decides — or declines.", color: STATE_COLORS.green },
      ]}
    />
  );
}
