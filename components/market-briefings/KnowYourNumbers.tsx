import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const NUMBERS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Interest index",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Relative interest from 0 to 100
        </span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">
          within one chart. It isn&apos;t a search
        </span>
        <br className="hidden xl:inline" /> count.
      </>
    ),
    image: "/images/market-briefings/num-index.webp",
    icon: "/images/market-briefings/icons/num-index.svg",
  },
  {
    title: "Count",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          An actual number of events, like
        </span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">
          searches or visits, from a stated
        </span>
        <br className="hidden xl:inline" /> source.
      </>
    ),
    image: "/images/market-briefings/num-count.webp",
    icon: "/images/market-briefings/icons/num-count.svg",
  },
  {
    title: "Share",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          A part of a defined whole. Only
        </span>
        <br className="hidden xl:inline" /> meaningful if the whole is stated.
      </>
    ),
    image: "/images/market-briefings/num-share.webp",
    icon: "/images/market-briefings/icons/num-share.svg",
  },
  {
    title: "Referral",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Visits that arrived from a known
        </span>
        <br className="hidden xl:inline" /> source, on consenting sites only.
      </>
    ),
    image: "/images/market-briefings/num-referral.webp",
    icon: "/images/market-briefings/icons/num-referral.svg",
  },
];

/** Section 05 — Know your numbers (An index isn't a volume) */
export default function KnowYourNumbers() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Know your numbers
              </p>

              <SplitText
                as="h2"
                text="An index isn't a volume"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[16px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
              <span className="xl:whitespace-nowrap">
                Search-interest indexes, counts, shares and referrals measure
              </span>
              <br className="hidden xl:inline" /> different things. Briefings
              never convert one into another.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
          {NUMBERS.map((card, index) => (
            <Reveal key={card.title} delay={index * 55} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[293/220] w-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1400px) 295px, (min-width: 1024px) 23vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 min-[1400px]:p-[22px]">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={card.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5 shrink-0"
                    />
                    <h3 className="text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                      {card.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[13.5px] font-normal leading-[21.5px] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px]">
                    {card.description}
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
