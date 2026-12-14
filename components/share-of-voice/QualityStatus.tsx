import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";

const STATES = [
  {
    title: "Observed",
    text: "Eligible records and provenance meet the method.",
    image: `${IMG}status-observed.webp`,
    accent: "#00C8B8",
  },
  {
    title: "Partial",
    text: "Some sources or slices are missing. No total implied.",
    image: `${IMG}status-partial.webp`,
    accent: "#F2B84B",
  },
  {
    title: "Stale",
    text: "Past its freshness window. The observed-through date shows.",
    image: `${IMG}status-stale.webp`,
    accent: "#F2B84B",
  },
  {
    title: "Observed zero",
    text: "A complete eligible set, found to hold no qualifying events.",
    image: `${IMG}status-observed-zero.webp`,
    accent: "#10535A",
  },
  {
    title: "Not measurable",
    text: "Rights, access or sample is insufficient. Shown as N/A.",
    image: `${IMG}status-not-measurable.webp`,
    accent: "#9AA9AB",
  },
  {
    title: "Restricted",
    text: "Not approved for this audience. No metrics or identifiers.",
    image: `${IMG}status-restricted.webp`,
    accent: "#9AA9AB",
  },
];

/** Section 10 — Quality status (Six states, and what "zero" really means) */
export default function QualityStatus() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / Quality status
              </p>
              <SplitText
                as="h2"
                text="Six states, and what “zero” really means"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>
            <p className="max-w-[520px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px] lg:flex-1">
              Not observable is never shown as zero.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {STATES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 70}>
              <article
                className="flex h-full min-h-[140px] items-center gap-[18px] rounded-[20px] border border-[#DCE8E8] border-l-[5px] bg-white py-3.5 pl-3.5 pr-5"
                style={{ borderLeftColor: item.accent }}
              >
                <div className="relative h-[110px] w-[110px] shrink-0 overflow-hidden rounded-[14px] bg-[#0B3D44] sm:w-[130px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="130px"
                    className="object-cover"
                  />
                </div>
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {item.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
