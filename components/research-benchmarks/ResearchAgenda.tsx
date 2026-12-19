import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/research-benchmarks/";
const ICON = "/images/research-benchmarks/icons/";

const AGENDA_GROUPS = [
  {
    title: "Search visibility",
    image: "agenda-search.webp",
    icon: "agenda-search.svg",
    items: [
      { code: "B01", title: "Crawl and index coverage" },
      { code: "B02", title: "Technical page experience" },
      { code: "B03", title: "Structured-data coverage" },
      { code: "B04", title: "Organic results volatility" },
    ],
  },
  {
    title: "AI answers",
    image: "agenda-ai.webp",
    icon: "agenda-ai.svg",
    items: [
      { code: "B05", title: "AI citation incidence" },
      { code: "B06", title: "AI brand mentions" },
      { code: "B07", title: "AI answer referrals" },
      { code: "B08", title: "Citations vs mentions" },
      { code: "B13", title: "Source turnover in answers" },
    ],
  },
  {
    title: "Context & variation",
    image: "agenda-context.webp",
    icon: "agenda-context.svg",
    items: [
      { code: "B09", title: "Market and language differences" },
      { code: "B10", title: "Source freshness lag" },
      { code: "B11", title: "Topic concentration" },
      { code: "B12", title: "Repeated-run variability" },
    ],
  },
  {
    title: "Method quality",
    image: "agenda-quality.webp",
    icon: "agenda-quality.svg",
    items: [
      { code: "B14", title: "Missing-source rates" },
      { code: "B15", title: "Accessibility of research pages" },
      { code: "B16", title: "Agreement between methods" },
    ],
  },
] as const;

export default function ResearchAgenda() {
  return (
    <section
      id="research-agenda"
      className="w-full border-t border-[#E3ECEC] bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_538px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Research agenda
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Sixteen questions we'd like to study" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#4C6669]">
              These are topics, not findings. Nothing has been measured yet. Each
              needs its own design, data rights and review before any result
              appears.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {AGENDA_GROUPS.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 75}>
              <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#DCE8E8] bg-white">
                <div className="relative h-[240px] w-full overflow-hidden">
                  <Image
                    src={`${IMG}${group.image}`}
                    alt={group.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E2F7F4]">
                      <Image
                        src={`${ICON}${group.icon}`}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-[22px] font-bold text-[#0C2E30]">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="mt-5 divide-y divide-[#EDF3F3]">
                    {group.items.map((item) => (
                      <li
                        key={item.code}
                        className="flex items-center justify-between gap-3 py-3 text-sm"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-bold text-[#0A6B66]">
                            {item.code}
                          </span>
                          <span className="font-bold text-[#0C2E30]">
                            {item.title}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#EEF3F3] px-2.5 py-0.5 text-xs font-bold text-[#4C6669]">
                          Proposed
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
