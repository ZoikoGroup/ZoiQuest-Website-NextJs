import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ACCESS_CARDS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Captions",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          For all speech and meaningful
        </span>
        <br className="hidden lg:inline" /> sound.
      </>
    ),
    image: "/images/learning-library/access-captions.webp",
    icon: "/images/learning-library/icons/acc-1.svg",
  },
  {
    title: "Transcripts",
    description: "The full lesson as readable text.",
    image: "/images/learning-library/access-transcripts.webp",
    icon: "/images/learning-library/icons/acc-2.svg",
  },
  {
    title: "Text alternatives",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Every diagram is also described in
        </span>
        <br className="hidden lg:inline" /> words.
      </>
    ),
    image: "/images/learning-library/access-alternatives.webp",
    icon: "/images/learning-library/icons/acc-3.svg",
  },
  {
    title: "Keyboard & zoom",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Works at 400% zoom and without a
        </span>
        <br className="hidden lg:inline" /> mouse.
      </>
    ),
    image: "/images/learning-library/access-keyboard.webp",
    icon: "/images/learning-library/icons/acc-4.svg",
  },
];

/** Section 12 — Accessible learning (Learn however works for you) */
export default function AccessibleLearning() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Accessible learning
              </p>

              <SplitText
                as="h2"
                text="Learn however works for you"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28.05px]">
              <span className="min-[1400px]:whitespace-nowrap">
                Designed to WCAG 2.2 AA. That&apos;s a design target, not a
                certification.
              </span>
              <br className="hidden min-[1400px]:inline" /> A video goes live
              only once it has captions and a transcript.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 min-[1400px]:gap-5">
          {ACCESS_CARDS.map((card, index) => (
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
