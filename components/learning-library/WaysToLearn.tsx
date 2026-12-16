import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const WAYS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Articles",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Concepts explained in plain
        </span>
        <br className="hidden lg:inline" /> language, with sources.
      </>
    ),
    image: "/images/learning-library/format-articles.webp",
    icon: "/images/learning-library/icons/format-1.svg",
  },
  {
    title: "Tutorials",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Step-by-step tasks with an
        </span>
        <br className="hidden lg:inline" /> expected result.
      </>
    ),
    image: "/images/learning-library/format-tutorials.webp",
    icon: "/images/learning-library/icons/format-2.svg",
  },
  {
    title: "Worked examples",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Realistic scenarios using clearly
        </span>
        <br className="hidden lg:inline" /> fictional data.
      </>
    ),
    image: "/images/learning-library/format-examples.webp",
    icon: "/images/learning-library/icons/format-3.svg",
  },
  {
    title: "Video",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Only when captions and a transcript
        </span>
        <br className="hidden lg:inline" /> are ready.
      </>
    ),
    image: "/images/learning-library/format-video.webp",
    icon: "/images/learning-library/icons/format-4.svg",
  },
];

/** Section 02 — Ways to learn (Read it, follow it, or see it worked through) */
export default function WaysToLearn() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Ways to learn
              </p>

              <SplitText
                as="h2"
                lines={["Read it, follow it, or see it", "worked through"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28.05px]">
              <span className="min-[1400px]:whitespace-nowrap">
                Every lesson works as text first, so you can learn offline, with
                a
              </span>
              <br className="hidden min-[1400px]:inline" /> screen reader or
              without sound.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 min-[1400px]:gap-5">
          {WAYS.map((card, index) => (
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
                    <h3 className="text-[19px] font-bold leading-[25.95px] tracking-normal text-[#0C2E30]">
                      {card.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[15px] font-normal leading-[23.25px] tracking-normal text-[#51696B]">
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
