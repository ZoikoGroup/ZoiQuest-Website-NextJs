import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    step: "01",
    title: "Ask one question",
    text: "About customers, visibility or a next move.",
    borderColor: "#10535A",
  },
  {
    step: "02",
    title: "Find the signals",
    text: "See where discoverability signals come from.",
    borderColor: "#00C8B8",
  },
  {
    step: "03",
    title: "Check the evidence",
    text: "With coverage and uncertainty in view.",
    borderColor: "#8A6A30",
  },
  {
    step: "04",
    title: "Choose a priority",
    text: "One realistic, evidence-led step.",
    borderColor: "#0A6B66",
  },
];

/** Section 4 — A realistic path (From a question to one priority) */
export default function RealisticPath() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="A realistic path"
          title="From a question to one priority"
          intro="A simple sequence you can actually follow — no audit, no connected account required to understand it."
          titleClassName={H2}
        />

        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {STEPS.map((item, i) => (
            <Reveal key={item.step} delay={i * 75}>
              <div
                className="flex h-full flex-col gap-1 rounded-[12px] border border-t-[4px] bg-white px-4 pb-4 pt-[21px]"
                style={{ borderColor: item.borderColor }}
              >
                <span className="text-xs font-bold leading-[19.2px] text-[#00C8B8]">
                  {item.step}
                </span>
                <h3 className="pt-0.5 text-[15px] font-bold leading-[16.2px] tracking-[-0.018em] text-[#284648]">
                  {item.title}
                </h3>
                <p className="text-[12.5px] leading-5 text-[#284648]">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
