import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const OVERVIEW_CARDS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "What we receive",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Public, licensed and customer-provided sources,
        </span>
        <br className="hidden lg:inline" /> each arriving under its own terms.
      </>
    ),
    image: "/images/data-rights-and-licensing/overview-1.png",
    icon: "/images/data-rights-and-licensing/icons/overview-1.svg",
  },
  {
    title: "What we may process",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Only for purposes a grant or contract covers.
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          Processing lawfully doesn&apos;t grant redistribution
        </span>
        <br className="hidden lg:inline" /> rights.
      </>
    ),
    image: "/images/data-rights-and-licensing/overview-2.png",
    icon: "/images/data-rights-and-licensing/icons/overview-2.svg",
  },
  {
    title: "What you can reuse",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Depends on what&apos;s in the output and where it&apos;s
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          going. Some uses need review, and some aren&apos;t
        </span>
        <br className="hidden lg:inline" /> available.
      </>
    ),
    image: "/images/data-rights-and-licensing/overview-3.png",
    icon: "/images/data-rights-and-licensing/icons/overview-3.svg",
  },
];

/** Section 03 — The short version (Receive, process, reuse: three different questions) */
export default function OverviewCards() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / The short version
              </p>

              <SplitText
                as="h2"
                lines={["Receive, process, reuse:", "three different questions"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13px] leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                Having data, being allowed to process it and being allowed to
                pass it
              </span>
              <br className="hidden lg:inline" /> on are separate rights, and
              each one has to be shown separately.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3 min-[1400px]:gap-6">
          {OVERVIEW_CARDS.map((card, index) => (
            <Reveal key={card.title} delay={index * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[395/247] w-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1400px) 397px, (min-width: 1024px) 31vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 min-[1400px]:p-6">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px] shrink-0"
                    />
                    <h3 className="text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                      {card.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-[11px] leading-[18.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13px] min-[1400px]:leading-[22.5px] min-[1400px]:tracking-[-0.01em]">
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
