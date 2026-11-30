import { Reveal } from "@/components/home";
import { IconCard, SectionHeader } from "@/components/ai-visibility/parts";
import { GlobeIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { FileEditIcon, LayersIcon, ListOrderedIcon, LockIcon, SearchIcon } from "@/components/technical-site-audits/icons";

const FIELDS = [
  { Icon: SearchIcon, title: "Observed signal", text: "The question, query or gap that triggered it." },
  { Icon: LayersIcon, title: "Topic cluster", text: "The theme it belongs to and why." },
  { Icon: ListOrderedIcon, title: "Action & rationale", text: "Create, update, consolidate or answer — explained." },
  { Icon: FileEditIcon, title: "Affected content", text: "Which page or topic it relates to." },
  { Icon: GlobeIcon, title: "Scope", text: "Entity, market and language it applies to." },
  { Icon: LockIcon, title: "Rights", text: "Only rights-cleared, scoped observation." },
];

/** Section 9 — Evidence on every opportunity (what each suggestion carries) */
export default function SuggestionAnatomy() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Evidence on every opportunity"
          title="What each suggestion carries"
          intro="So a reviewer can trust, trace and challenge it."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {FIELDS.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 70}>
              <IconCard {...f} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
