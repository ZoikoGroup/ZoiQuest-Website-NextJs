import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const AUDIENCES: {
  alt: string;
  title: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    alt: "Market strategists",
    title: (
      <>
        Market
        <br />
        strategists
      </>
    ),
    image: "/images/market-briefings/audience-strategists.webp",
    icon: "/images/market-briefings/icons/aud-strategists.svg",
  },
  {
    alt: "Analysts",
    title: "Analysts",
    image: "/images/market-briefings/audience-analysts.webp",
    icon: "/images/market-briefings/icons/aud-analysts.svg",
  },
  {
    alt: "Content leads",
    title: "Content leads",
    image: "/images/market-briefings/audience-content.webp",
    icon: "/images/market-briefings/icons/aud-content.svg",
  },
  {
    alt: "Executives",
    title: "Executives",
    image: "/images/market-briefings/audience-executives.webp",
    icon: "/images/market-briefings/icons/aud-executives.svg",
  },
  {
    alt: "Journalists",
    title: "Journalists",
    image: "/images/market-briefings/audience-journalists.webp",
    icon: "/images/market-briefings/icons/aud-journalists.svg",
  },
  {
    alt: "Accessibility readers",
    title: (
      <>
        Accessibility
        <br />
        readers
      </>
    ),
    image: "/images/market-briefings/audience-accessibility.webp",
    icon: "/images/market-briefings/icons/aud-accessibility.svg",
  },
];

/** Section 03 — Who it's for (Context for decisions, not headlines) */
export default function WhoItsFor() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Who it&apos;s for
            </p>

            <SplitText
              as="h2"
              text="Context for decisions, not headlines"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[600px] text-[15px] leading-[26px] text-[#51696B] lg:text-[17px] lg:leading-[28.05px] lg:whitespace-nowrap">
              Written so you can tell what&apos;s known, what&apos;s inferred
              and what&apos;s missing.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-[64px] lg:grid-cols-6">
          {AUDIENCES.map((card, idx) => (
            <Reveal key={card.alt} delay={idx * 45} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-square w-full">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1400px) 193px, (min-width: 1024px) 16vw, 48vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 items-start gap-2 p-4">
                  <Image
                    src={card.icon}
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="mt-0.5 size-[18px] shrink-0"
                  />
                  <h3 className="text-[15px] font-bold leading-[20.5px] text-[#0C2E30] min-[1400px]:text-[16px] min-[1400px]:leading-[21.86px]">
                    {card.title}
                  </h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
