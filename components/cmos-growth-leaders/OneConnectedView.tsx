import Image from "next/image";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/cmos-growth-leaders/icons/";

const CHANNELS = [
  {
    icon: `${ICON}view-search.svg`,
    title: "Search visibility",
    text: "Unpaid presence in classic results.",
  },
  {
    icon: `${ICON}view-ai-answers.svg`,
    title: "AI answers",
    text: "Mention and citation, sampled and distinct.",
  },
  {
    icon: `${ICON}view-market-demand.svg`,
    title: "Market demand",
    text: "Interest signals, relative and disclosed.",
  },
  {
    icon: `${ICON}view-competitive.svg`,
    title: "Competitive context",
    text: "Scoped, comparable cohorts.",
  },
  {
    icon: `${ICON}view-content.svg`,
    title: "Content opportunities",
    text: "Evidence-backed, for the team to own.",
  },
  {
    icon: `${ICON}view-confidence.svg`,
    title: "Confidence",
    text: "Observed vs modeled, always labelled.",
  },
];

/** Section 8 — One connected view (SEO, AEO and GEO — on one page for a leader) */
export default function OneConnectedView() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="One connected view"
          title="SEO, AEO and GEO — on one page for a leader"
          intro="The channels that shape discovery, kept distinct but shown together."
          titleClassName={H2}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {CHANNELS.map((item, i) => (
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
