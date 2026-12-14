import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/home";
import { BG, SECTION_Y, SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

export interface SeoImageCardItem {
  icon: string;
  title: ReactNode;
  titleKey: string;
  text: ReactNode;
  image: string;
  alt: string;
}

/** Four photo cards with floating Figma SVG icon badge. */
export default function ImageCardGrid({
  eyebrow,
  title,
  items,
  bg = "tint",
  cardHeightClass = "min-h-[374px]",
  titleMinHeightClass = "",
}: {
  eyebrow: string;
  title: string;
  items: SeoImageCardItem[];
  bg?: keyof typeof BG;
  cardHeightClass?: string;
  titleMinHeightClass?: string;
}) {
  return (
    <section className={`w-full ${BG[bg]} ${SECTION_Y}`}>
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          titleClassName={H2}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-[22px]">
          {items.map((item, i) => (
            <Reveal key={item.titleKey} delay={i * 80}>
              <article
                className={`group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(7,40,44,0.3)] ${cardHeightClass}`}
              >
                <div className="relative h-[200.41px] w-full shrink-0 overflow-hidden bg-[#F4F8F8]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 293px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-[14px] left-[14px] flex size-[44px] items-center justify-center rounded-[12px] bg-white shadow-[0_6px_16px_0_rgba(12,46,48,0.14)]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={21}
                      height={21}
                      unoptimized
                      className="size-[21px]"
                    />
                  </span>
                </div>

                <div className="flex flex-col gap-[15px] px-[22px] pb-[38px] pt-[30px]">
                  <h3
                    className={`text-[19px] font-bold leading-[20.52px] tracking-[-0.018em] text-[#0C2E30] ${titleMinHeightClass}`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[23.25px] text-[#51696B]">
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
