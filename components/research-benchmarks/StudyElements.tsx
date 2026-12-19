import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/research-benchmarks/icons/";

const STUDY_ELEMENTS = [
  {
    title: "Research question",
    description: "What exactly was asked.",
    icon: "elem-question.svg",
  },
  {
    title: "Sample",
    description: "Who or what was included, and how many.",
    icon: "elem-sample.svg",
  },
  {
    title: "Denominator",
    description: "What every percentage is a share of.",
    icon: "elem-denominator.svg",
  },
  {
    title: "Data source",
    description: "Where the data came from, and the rights to use it.",
    icon: "elem-source.svg",
  },
  {
    title: "Time window",
    description: "When the data was collected.",
    icon: "elem-window.svg",
  },
  {
    title: "Limits",
    description: "What the study can't tell you.",
    icon: "elem-limits.svg",
  },
  {
    title: "Uncertainty",
    description: "How precise the estimates are.",
    icon: "elem-uncertainty.svg",
  },
  {
    title: "Revision history",
    description: "Every correction, dated.",
    icon: "elem-history.svg",
  },
] as const;

export default function StudyElements() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_538px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#00C8B8]">
                / What every study shows
              </p>
            </Reveal>
            <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]">
              <SplitText text="Eight things you'll always see next to a result" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#C9DADB]">
              If any of these is missing, the study isn&apos;t published.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STUDY_ELEMENTS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 50}>
              <article className="flex h-full flex-col rounded-[16px] border border-[#1E4448] bg-[#133236] p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#1B4A4F]">
                  <Image
                    src={`${ICON}${item.icon}`}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 text-[17px] font-bold leading-[1.3] text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.55] text-[#B4CACD]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
