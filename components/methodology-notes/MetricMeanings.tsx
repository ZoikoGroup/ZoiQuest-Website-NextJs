import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/methodology-notes/icons/";

const MIX_UPS = [
  {
    title: "Clicks aren't sessions",
    description:
      "A search click and an analytics session are counted differently.",
    icon: "meaning-clicks.svg",
  },
  {
    title: "Mentions aren't citations",
    description: "Being named isn't being linked as a source.",
    icon: "meaning-mentions.svg",
  },
  {
    title: "Index isn't volume",
    description: "A relative interest score isn't a search count.",
    icon: "meaning-index.svg",
  },
  {
    title: "Crawled isn't indexed",
    description: "Fetching a page doesn't mean it's stored.",
    icon: "meaning-crawled.svg",
  },
] as const;

export default function MetricMeanings() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_480px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Metric meanings
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Four mix-ups we guard against" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#4C6669]">
              Each method note names the provider&apos;s definition, unit and
              scope, so these never blur together.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MIX_UPS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 70}>
              <article className="flex h-full flex-col rounded-[18px] border border-[#DCE6E6] bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                  <Image
                    src={`${ICON}${item.icon}`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.6] text-[#4C6669]">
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
