import Image from "next/image";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/seo-content-teams/icons/";

const TOOLKIT = [
  {
    icon: `${ICON}toolkit-keyword.svg`,
    title: "Keyword Research",
    text: "Intent, question families and themes.",
  },
  {
    icon: `${ICON}toolkit-serp.svg`,
    title: "SERP Analysis",
    text: "How a result page is built for a query.",
  },
  {
    icon: `${ICON}toolkit-rank.svg`,
    title: "Rank Tracking",
    text: "Observed position movement over time.",
  },
  {
    icon: `${ICON}toolkit-audit.svg`,
    title: "Technical Site Audits",
    text: "Crawl, index and site-health findings.",
  },
  {
    icon: `${ICON}toolkit-ai.svg`,
    title: "AI Visibility",
    text: "Presence in AI answers, sampled.",
  },
  {
    icon: `${ICON}toolkit-content.svg`,
    title: "Content Opportunities",
    text: "Evidence-backed, reviewable actions.",
  },
];

/** Section 9 — Your toolkit (The capabilities behind the workflow) */
export default function ToolkitGrid() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Your toolkit"
          title="The capabilities behind the workflow"
          intro="Each one a distinct capability — linked only when approved and live."
          titleClassName={H2}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {TOOLKIT.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 70}>
              <div className="flex h-full flex-col gap-[6px] rounded-[12px] border border-[#DCE8E8] bg-white p-[18px] transition-colors hover:border-[#9ED3CF]">
                <div className="flex items-center gap-[9px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={19}
                    height={19}
                    unoptimized
                    className="size-[19px] shrink-0"
                  />
                  <span className="text-[15px] font-semibold leading-6 text-[#284648]">
                    {item.title}
                  </span>
                </div>
                <p className="text-[13.5px] leading-[21.6px] text-[#284648]">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
