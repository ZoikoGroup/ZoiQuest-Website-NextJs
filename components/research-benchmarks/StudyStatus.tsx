import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/research-benchmarks/icons/";

const STATUS_LABELS = [
  {
    label: "Proposed",
    icon: "status-proposed.svg",
    pillClass: "bg-[#EEF3F3] text-[#4C6669]",
    description: "An idea on the agenda. No data yet.",
  },
  {
    label: "Specimen",
    icon: "status-specimen.svg",
    pillClass: "bg-[#FDF4E7] text-[#8A3A12]",
    description: "A layout example with no real figures.",
  },
  {
    label: "In review",
    icon: "status-review.svg",
    pillClass: "bg-[#FFF3DC] text-[#7D5008]",
    description: "Being checked by an independent reviewer.",
  },
  {
    label: "Published",
    icon: "status-published.svg",
    pillClass: "bg-[#E2F7F4] text-[#0A6B66]",
    description: "Reviewed, with full method and data rights.",
  },
  {
    label: "Corrected",
    icon: "status-corrected.svg",
    pillClass: "bg-[#DCE8E8] text-[#10535A]",
    description: "Updated, with a dated note of what changed.",
  },
  {
    label: "Withdrawn",
    icon: "status-withdrawn.svg",
    pillClass: "bg-[#EEF3F3] text-[#4C6669]",
    description: "Retracted. The notice stays visible.",
  },
] as const;

export default function StudyStatus() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
              / Study status
            </p>
          </Reveal>
          <h2 className={`${H2} mt-3`}>
            <SplitText text="Six labels, so you always know what you're reading" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
              Only studies marked &ldquo;Published&rdquo; ever show findings.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {STATUS_LABELS.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 55}>
              <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#DCE8E8] bg-white p-5">
                <div
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${item.pillClass}`}
                >
                  <Image
                    src={`${ICON}${item.icon}`}
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </div>

                <p className="mt-5 text-sm leading-[1.55] text-[#4C6669]">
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
