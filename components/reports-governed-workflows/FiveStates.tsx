import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STATES = [
  { title: "Observation", text: "Evidence, with its source and limits.", color: "#165258" },
  { title: "Recommendation", text: "A reviewed suggestion — not a decision.", color: "#10735F" },
  { title: "Decision", text: "A human choice, recorded with rationale.", color: "#00C8B8" },
  { title: "Publication", text: "A scoped report, shared to an audience.", color: "#8C6A2E" },
  { title: "Authorized action", text: "Separately granted — executed in ZoikoVertex.", color: "#B5524F" },
];

/** Section 2 — Five states, never conflated */
export default function FiveStates() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Five states, never conflated"
          title="From an observation to an authorized action"
          intro="Each is a different thing, with a different standard of evidence and control. ZoiQuest keeps them distinct so accountability is never blurred."
        />

        <ol className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {STATES.map(({ title, text, color }, i) => (
            <li key={title}>
              <Reveal delay={i * 70} className="h-full">
                <div
                  className="h-full min-h-[148px] rounded-[12px] border border-t-4 bg-white px-4 pb-6 pt-5"
                  style={{ borderColor: color }}
                >
                  <p className="text-xs font-semibold text-[#00B3A4]">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2.5 text-[15px] font-semibold text-[#0C2E30]">{title}</p>
                  <p className="mt-1 text-[13px] leading-5 text-[#2F4F52]">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
