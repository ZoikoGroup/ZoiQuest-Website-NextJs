import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TOPIC_GROUPS = [
  {
    title: "Territory & language",
    image: "/images/market-briefings/topic-territory.webp",
    icon: "/images/market-briefings/icons/topic-territory.svg",
    items: [
      { code: "M01", title: "Search interest by territory" },
      { code: "M02", title: "Language discovery changes" },
      { code: "M06", title: "Local service search patterns" },
      { code: "M09", title: "AI mentions across territories" },
    ],
  },
  {
    title: "Industry categories",
    image: "/images/market-briefings/topic-industry.webp",
    icon: "/images/market-briefings/icons/topic-industry.svg",
    items: [
      { code: "M03", title: "Retail seasonality" },
      { code: "M04", title: "Financial topic attention" },
      { code: "M05", title: "Healthcare topic discovery" },
      { code: "M07", title: "B2B enterprise queries" },
      { code: "M12", title: "Education topics" },
      { code: "M13", title: "Travel discovery" },
      { code: "M14", title: "Software category attention" },
    ],
  },
  {
    title: "AI & channels",
    image: "/images/market-briefings/topic-ai.webp",
    icon: "/images/market-briefings/icons/topic-ai.svg",
    items: [
      { code: "M08", title: "AI answer source variation" },
      { code: "M10", title: "Organic referral context" },
      { code: "M11", title: "Mobile vs desktop context" },
    ],
  },
  {
    title: "Method & access",
    image: "/images/market-briefings/topic-method.webp",
    icon: "/images/market-briefings/icons/topic-method.svg",
    items: [
      { code: "M15", title: "Accessibility content discovery" },
      { code: "M16", title: "Cross-source validation" },
    ],
  },
];

/** Section 06 — Briefing topics (Sixteen topics we may cover) */
export default function BriefingTopics() {
  return (
    <section
      id="topics"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Briefing topics
              </p>

              <SplitText
                as="h2"
                text="Sixteen topics we may cover"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[16px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
              <span className="xl:whitespace-nowrap">
                Possible topics, not published reports. No trend, share or
                growth
              </span>
              <br className="hidden xl:inline" /> figure exists for any of them
              yet.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-2">
          {TOPIC_GROUPS.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 55} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[608/261] w-full">
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    sizes="(min-width: 1400px) 610px, (min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 pt-2">
                  <div className="flex h-[50px] items-center gap-2.5">
                    <Image
                      src={group.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5 shrink-0"
                    />
                    <h3 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      {group.title}
                    </h3>
                  </div>

                  <div className="divide-y divide-[#E3ECEC]">
                    {group.items.map((item) => (
                      <div
                        key={item.code}
                        className="flex min-h-[50px] items-center justify-between gap-3 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="w-[42px] shrink-0 text-[13px] font-bold leading-[17.76px] text-[#0A6B66]">
                            {item.code}
                          </span>
                          <span className="text-[15px] font-bold leading-[20.49px] text-[#0C2E30]">
                            {item.title}
                          </span>
                        </div>

                        <span className="inline-flex h-[26px] shrink-0 items-center rounded-full bg-[#EEF3F3] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#51696B]">
                          Proposed
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
