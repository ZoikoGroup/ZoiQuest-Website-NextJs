import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/methodology-notes/icons/";

const NOTE_PARTS = [
  {
    title: "Question",
    description: "What we wanted to know, and the unit measured.",
    icon: "part-question.svg",
  },
  {
    title: "Population",
    description: "Who or what the results describe.",
    icon: "part-population.svg",
  },
  {
    title: "Sampling",
    description: "How cases were chosen, and the count.",
    icon: "part-sampling.svg",
  },
  {
    title: "Metric definitions",
    description: "Exactly what each number means.",
    icon: "part-metric.svg",
  },
  {
    title: "Source provenance",
    description: "Where data came from, with rights.",
    icon: "part-provenance.svg",
  },
  {
    title: "Transformations",
    description: "Every cleaning and processing step.",
    icon: "part-transformations.svg",
  },
  {
    title: "Missing data",
    description: "What's missing, excluded or suppressed.",
    icon: "part-missing.svg",
  },
  {
    title: "Uncertainty",
    description: "How precise estimates are, or why we can't say.",
    icon: "part-uncertainty.svg",
  },
  {
    title: "Comparability",
    description: "What can and can't be compared.",
    icon: "part-comparability.svg",
  },
  {
    title: "Corrections",
    description: "Every version, and what changed.",
    icon: "part-corrections.svg",
  },
] as const;

export default function NoteAnatomy() {
  return (
    <section id="anatomy" className="w-full bg-[#07282C] py-20 text-white lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_420px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#00C8B8]">
                / What a method note covers
              </p>
            </Reveal>
            <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]">
              <SplitText text="Ten parts, in the same order every time" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#C9DADB]">
              So you can find the denominator or the limits without hunting for
              them.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {NOTE_PARTS.map((part, idx) => (
            <Reveal key={part.title} delay={idx * 45}>
              <div className="flex h-full flex-col rounded-[16px] border border-[#1E4448] bg-[#133236] p-[21px]">
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#1B4A4F]">
                  <Image
                    src={`${ICON}${part.icon}`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 text-base font-bold leading-[1.3] text-white">
                  {part.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.55] text-[#B4CACD]">
                  {part.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
