import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STAGES = [
  {
    icon: "/images/source-provenance/icons/time-observed.svg",
    title: "Observed",
    description: "When the evidence was first seen at source.",
  },
  {
    icon: "/images/source-provenance/icons/time-received.svg",
    title: "Received",
    description: "When it reached ZoiQuest’s systems.",
  },
  {
    icon: "/images/source-provenance/icons/time-processed.svg",
    title: "Processed",
    description: "When it was transformed into a statement.",
  },
  {
    icon: "/images/source-provenance/icons/time-reviewed.svg",
    title: "Reviewed",
    description: "When a person last checked it.",
  },
  {
    icon: "/images/source-provenance/icons/time-version.svg",
    title: "Method version",
    description: "The version of the method that produced it.",
  },
  {
    icon: "/images/source-provenance/icons/time-missingness.svg",
    title: "Missingness",
    description: "Where data is not-assessed — shown, never a false zero.",
  },
];

/** Section 10 — When, exactly (Time, tracked at every stage) */
export default function TimeTracked() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">When, exactly</span>
            </p>
            <SplitText
              as="h2"
              text="Time, tracked at every stage"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[775px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              “Fresh” means nothing without saying fresh as of when. Each stage
              keeps its own timestamp, so age is never guessed.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {STAGES.map((stage, idx) => (
            <Reveal key={stage.title} delay={idx * 60}>
              <div className="flex h-full min-h-[90px] flex-col justify-center rounded-[12px] border border-[#DCE8E8] bg-white px-[19px] py-[19px]">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={stage.icon}
                    alt=""
                    width={19}
                    height={19}
                    unoptimized
                    className="size-[19px] shrink-0"
                  />
                  <h3 className="text-[15px] font-semibold leading-6 text-[#284648]">
                    {stage.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[21.6px] text-[#284648]">
                  {stage.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
