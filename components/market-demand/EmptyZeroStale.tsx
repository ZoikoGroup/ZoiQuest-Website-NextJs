import Image from "next/image";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { Reveal } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICONS = "/images/market-demand/icons/";

const STATES = [
  {
    icon: `${ICONS}empty-na.svg`,
    title: "Empty",
    text: "Not collected, or rights not granted. We say so.",
    display: "N/A",
    subtext: "Not a zero",
  },
  {
    icon: `${ICONS}empty-zero.svg`,
    title: "Zero",
    text: "A complete source universe with validated zero events.",
    display: "0",
    subtext: "Only with proof",
  },
  {
    icon: `${ICONS}empty-stale.svg`,
    title: "Stale",
    text: "An old snapshot or a changed method. Dated and restated.",
    display: "⏱",
    subtext: "Timestamp shown",
  },
] as const;

export default function EmptyZeroStale() {
  return (
    <section className="bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Empty, zero or stale"
          title="Three different ways to show nothing"
          titleClassName={H2}
          center
        />

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {STATES.map((item, i) => (
            <Reveal key={item.title} delay={0.06 * i}>
              <div className="flex min-h-[338px] flex-col justify-between gap-6 rounded-[28px] border border-[#DCE8E8] bg-white p-8">
                <div>
                  <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <h3 className="mt-5 text-[24px] font-bold leading-[1.2] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#4A5F62]">
                    {item.text}
                  </p>
                </div>

                <div className="rounded-[16px] border-2 border-dashed border-[#DCE8E8] bg-[#F4F8F8] p-5 text-center">
                  <div className="text-[44px] font-bold leading-none text-[#10535A]">
                    {item.display}
                  </div>
                  <div className="mt-2 text-[13.3px] font-medium text-[#4A5F62]">
                    {item.subtext}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
