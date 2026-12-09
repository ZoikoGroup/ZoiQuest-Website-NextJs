import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

const CONTRACT_ITEMS = [
  {
    icon: `${ICON}scope-market.svg`,
    title: "Market and language",
    text: "Country, language and surface, each chosen on purpose.",
  },
  {
    icon: `${ICON}scope-time-window.svg`,
    title: "Time window",
    text: "Start, end and sampling interval.",
  },
  {
    icon: `${ICON}scope-universe.svg`,
    title: "Universe",
    text: "The fixed set of queries, prompts or topics, and the rules for inclusion.",
  },
  {
    icon: `${ICON}scope-cohort.svg`,
    title: "Competitor cohort",
    text: "Named abstract peers, with a versioned membership.",
  },
  {
    icon: `${ICON}scope-weighting.svg`,
    title: "Weighting",
    text: "Count, position or volume. Declared, never hidden.",
  },
];

/** Section 4 — Scope and observation contract (Five things to state before any share is read) */
export default function ObservationContract() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / Scope and observation contract
              </p>
              <SplitText
                as="h2"
                text="Five things to state before any share is read"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>
            <p className="max-w-[520px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px] lg:flex-1">
              No global scope is assumed. Each item is stated, not implied.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-3">
            {CONTRACT_ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="flex items-start gap-[18px] rounded-[20px] border border-[#DCE8E8] bg-white px-[22px] py-[18px] transition-colors hover:border-[#9ED3CF]">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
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
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={160}>
            <div className="relative h-[340px] overflow-hidden rounded-[32px] bg-[#0B3D44] sm:h-[501px]">
              <Image
                src={`${IMG}scope-analyst-desk.webp`}
                alt="Analyst at a desk reviewing observation scope"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
