import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow, H2 } from "@/components/rank-tracking/ui";

const QUESTIONS = [
  {
    icon: "/images/cmos-growth-leaders/icons/question-invest.svg",
    title: "Where do we invest?",
    body: (
      <>
        Opportunity framing and competitor
        <br className="hidden sm:inline" /> context before budget moves.
      </>
    ),
    notText: "a revenue promise.",
    borderColor: "#10535A",
  },
  {
    icon: "/images/cmos-growth-leaders/icons/question-ai.svg",
    title: "Are we visible in AI?",
    body: (
      <>
        Mention, citation and source quality,
        <br className="hidden sm:inline" /> kept distinct.
      </>
    ),
    notText: "guaranteed placement.",
    borderColor: "#00C8B8",
  },
  {
    icon: "/images/cmos-growth-leaders/icons/question-shift.svg",
    title: "What explains the shift?",
    body: (
      <>
        Rankings, surfaces and site
        <br className="hidden sm:inline" /> conditions that may be behind it.
      </>
    ),
    notText: "a single cause.",
    borderColor: "#8A6A30",
  },
  {
    icon: "/images/cmos-growth-leaders/icons/question-worth.svg",
    title: "Is it worth it?",
    body: (
      <>
        Where to investigate — with
        <br className="hidden sm:inline" /> uncertainty visible.
      </>
    ),
    notText: "audited ROI.",
    borderColor: "#0A6B66",
  },
];

/** Section 2 — The decisions you own (Four questions a growth leader actually faces) */
export default function ExecutiveQuestions() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[14.9px] pt-[2.5px]">
            <Eyebrow>The decisions you own</Eyebrow>
            <SplitText
              as="h2"
              text="Four questions a growth leader actually faces"
              className={H2}
            />
            <p className="max-w-[798px] pt-[1.1px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Each one answered with evidence and context — and an honest
              handoff where it
              <br className="hidden md:inline" /> needs more.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {QUESTIONS.map((item, i) => (
            <Reveal key={item.title} delay={i * 75} className="h-full">
              <article
                className="flex h-full flex-col gap-[6px] rounded-[18px] border border-t-[4px] bg-white px-6 pb-9 pt-6 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(7,40,44,0.35)]"
                style={{ borderColor: item.borderColor }}
              >
                <div className="pb-[4.17px] pt-[6.02px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={17}
                    height={17}
                    unoptimized
                    className="size-[17px]"
                  />
                </div>
                <h3 className="pt-[7px] text-[17px] font-bold leading-[18.36px] tracking-[-0.018em] text-[#0C2E30]">
                  {item.title}
                </h3>
                <p className="flex-1 pb-[6px] text-[14px] leading-[22.4px] text-[#284648]">
                  {item.body}
                </p>
                <p className="border-t border-[#DCE8E8] pt-[10px] text-[12.5px] leading-[20px]">
                  <span className="font-semibold text-[#0A6B66]">Not:</span>{" "}
                  <span className="font-normal text-[#284648]">
                    {item.notText}
                  </span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
