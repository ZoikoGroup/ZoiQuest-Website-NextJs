import { Reveal } from "@/components/home";
import { MessageIcon } from "@/components/ai-visibility/icons";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { PulseIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { FileEditIcon } from "@/components/technical-site-audits/icons";
import { MergeIcon } from "./icons";

const ACTIONS = [
  { Icon: FileEditIcon, title: "Create", text: "A genuinely new topic worth covering, backed by observed demand or questions.", evidence: "gap vs demand & coverage.", color: "#165258" },
  { Icon: PulseIcon, title: "Update", text: "Refresh an existing page that's incomplete, dated or slipping.", evidence: "change vs current content.", color: "#00C8B8" },
  { Icon: MergeIcon, title: "Consolidate", text: "Merge overlapping pages competing for the same intent.", evidence: "observed overlap.", color: "#8C6A2E" },
  { Icon: MessageIcon, title: "Answer", text: "Cover an unanswered question or intent your content misses.", evidence: "question with no clear answer.", color: "#10735F" },
];

/** Section 4 — What counts as an opportunity (four actions) */
export default function Actions() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="What counts as an opportunity"
          title={'Four actions — not just "make more content"'}
          intro="Every opportunity is one of four explicit actions, each with a rationale, its evidence, and a human sign-off."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {ACTIONS.map(({ Icon, title, text, evidence, color }, i) => (
            <Reveal key={title} delay={i * 80}>
              <article
                className="flex h-full flex-col rounded-[18px] border border-t-4 bg-white px-6 pb-5 pt-7 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(7,40,44,0.35)]"
                style={{ borderColor: color }}
              >
                <Icon className="size-5 text-[#165258]" />
                <h3 className="mt-4 text-lg font-semibold text-[#0C2E30]">{title}</h3>
                <p className="mt-1 flex-1 text-[15px] leading-6 text-[#2F4F52]">{text}</p>
                <p className="mt-5 border-t border-[#DCE8E8] pt-3 text-[13px] leading-5 text-[#2F4F52]">
                  <span className="font-semibold text-[#0A6B66]">Evidence:</span> {evidence}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
