import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CATEGORIES: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "Source rights",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Copyright, database and licence terms
        </span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">
          set by the people who publish or
        </span>
        <br className="hidden xl:inline" /> provide the data.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/cat-1.svg",
  },
  {
    title: "Personal-data rights",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Individuals&apos; privacy rights, handled
        </span>
        <br className="hidden xl:inline" /> through the Privacy Center.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/cat-2.svg",
  },
  {
    title: "Customer input rights",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          What you upload stays subject to your
        </span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">
          terms. We don&apos;t take ownership by
        </span>
        <br className="hidden xl:inline" /> ingesting it.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/cat-3.svg",
  },
  {
    title: "Output restrictions",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Generated results can carry limits from
        </span>
        <br className="hidden xl:inline" /> the sources they draw on.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/cat-4.svg",
  },
];

/** Section 04 — Rights categories (Four kinds of rights, four different rules) */
export default function RightsCategories() {
  return (
    <section
      id="rights-categories"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[410px_1fr] lg:gap-10 min-[1400px]:grid-cols-[528px_648px] min-[1400px]:justify-between">
          <Reveal>
            <div className="relative aspect-[528/660] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/data-rights-and-licensing/rights-categories.png"
                alt="Separating source, personal-data, customer, and output rights"
                fill
                sizes="(min-width: 1400px) 528px, (min-width: 1024px) 410px, 100vw"
                className="object-cover"
              />

              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-[14px] bg-white px-4 py-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.16)] sm:right-auto sm:min-w-[330px] min-[1400px]:w-[480px]">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E2F7F4]">
                  <Image
                    src="/images/data-rights-and-licensing/icons/kept-separate.svg"
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5"
                  />
                </span>
                <div className="min-w-0">
                  <p className="text-[14.5px] font-bold leading-[20.49px] text-[#0C2E30] min-[1400px]:text-[15px]">
                    Kept separate, never merged
                  </p>
                  <p className="text-[12.5px] leading-[17.76px] text-[#51696B] min-[1400px]:text-[13px]">
                    A privacy request isn&apos;t a licensing decision
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Rights categories
              </p>

              <SplitText
                as="h2"
                lines={["Four kinds of rights, four", "different rules"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  Being able to see or access something never settles who owns
                  it or what you may
                </span>
                <br className="hidden xl:inline" /> do with it.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CATEGORIES.map((card) => (
                  <div
                    key={card.title}
                    className="flex min-h-[147px] flex-col rounded-[16px] border border-[#E3ECEC] bg-white p-4 min-[1400px]:p-[21px]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={card.icon}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="size-5 shrink-0"
                      />
                      <h3 className="text-[17px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                        {card.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-[11.5px] leading-[18.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
