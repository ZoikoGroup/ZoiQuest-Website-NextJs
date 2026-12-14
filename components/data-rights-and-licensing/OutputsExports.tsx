import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const OUTPUTS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Reports",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Carry the strictest terms of any
        </span>
        <br className="hidden lg:inline" /> source they include.
      </>
    ),
    image: "/images/data-rights-and-licensing/output-1.png",
    icon: "/images/data-rights-and-licensing/icons/exp-1.svg",
  },
  {
    title: "API outputs",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Checked against the stated
        </span>
        <br className="hidden lg:inline" /> purpose on each call.
      </>
    ),
    image: "/images/data-rights-and-licensing/output-2.png",
    icon: "/images/data-rights-and-licensing/icons/exp-2.svg",
  },
  {
    title: "Screenshots",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Still covered by the source&apos;s display
        </span>
        <br className="hidden lg:inline" /> and credit terms.
      </>
    ),
    image: "/images/data-rights-and-licensing/output-3.png",
    icon: "/images/data-rights-and-licensing/icons/exp-3.svg",
  },
  {
    title: "Sharing",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Each new recipient must be allowed
        </span>
        <br className="hidden lg:inline" /> by every source.
      </>
    ),
    image: "/images/data-rights-and-licensing/output-4.png",
    icon: "/images/data-rights-and-licensing/icons/exp-4.svg",
  },
];

/** Section 11 — Exports & downstream use (Restrictions follow the data wherever it goes) */
export default function OutputsExports() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Exports &amp; downstream use
            </p>

            <SplitText
              as="h2"
              lines={["Restrictions follow the data wherever", "it goes"]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[820px] text-[15px] leading-[25px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[16.5px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.005em]">
              <span className="lg:whitespace-nowrap">
                Before anything leaves, every source in it is checked. If any
                one of them is unverified,
              </span>
              <br className="hidden md:inline" /> expired or incompatible, the
              export is blocked or sent for review.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 min-[1400px]:gap-5">
          {OUTPUTS.map((card, index) => (
            <Reveal key={card.title} delay={index * 55}>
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

                <div className="flex flex-1 flex-col p-4 min-[1400px]:p-6">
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

                  <p className="mt-2.5 text-[11px] leading-[18.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.01em]">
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
