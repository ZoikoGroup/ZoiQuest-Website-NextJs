import Image from "next/image";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

export interface IconCardItem {
  icon: string;
  title: string;
  text: string;
}

/** Header + six bordered icon cards in three columns matching Figma. */
export default function IconCardGrid({
  eyebrow,
  title,
  intro,
  items,
  bg = "white",
}: {
  eyebrow: string;
  title: string;
  intro: string;
  items: IconCardItem[];
  bg?: "white" | "tint";
}) {
  return (
    <section
      className={`w-full ${bg === "white" ? "bg-white" : "bg-[#F4F8F8]"} py-20 lg:py-[114px]`}
    >
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          intro={intro}
          titleClassName={H2}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 70}>
              <div className="flex h-full flex-col gap-1.5 rounded-[12px] border border-[#DCE8E8] bg-white p-[18px] transition-colors hover:border-[#9ED3CF]">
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
