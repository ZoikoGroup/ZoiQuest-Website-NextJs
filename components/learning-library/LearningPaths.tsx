import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PATHS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "New practitioners",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Start with how search engines find, store and rank
        </span>
        <br className="hidden lg:inline" /> pages.
      </>
    ),
    image: "/images/learning-library/path-practitioners.webp",
    icon: "/images/learning-library/icons/path-1.svg",
  },
  {
    title: "Content strategists",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Write sourced answers, without promises of AI
        </span>
        <br className="hidden lg:inline" /> citations.
      </>
    ),
    image: "/images/learning-library/path-strategists.webp",
    icon: "/images/learning-library/icons/path-2.svg",
  },
  {
    title: "Search analysts",
    description: "Observe carefully and report uncertainty honestly.",
    image: "/images/learning-library/path-analysts.webp",
    icon: "/images/learning-library/icons/path-3.svg",
  },
  {
    title: "Technical marketers",
    description: "Work through an indexability investigation.",
    image: "/images/learning-library/path-technical.webp",
    icon: "/images/learning-library/icons/path-4.svg",
  },
  {
    title: "Team leads",
    description: "Turn findings into a clear, qualified report.",
    image: "/images/learning-library/path-leads.webp",
    icon: "/images/learning-library/icons/path-5.svg",
  },
  {
    title: "Accessibility learners",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Make lessons work without audio, video or a
        </span>
        <br className="hidden lg:inline" /> mouse.
      </>
    ),
    image: "/images/learning-library/path-accessibility.webp",
    icon: "/images/learning-library/icons/path-6.svg",
  },
];

/** Section 03 — Learning paths (Pick the path that fits your role) */
export default function LearningPaths() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Learning paths
            </p>

            <SplitText
              as="h2"
              text="Pick the path that fits your role"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[740px] text-[15px] leading-[26px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              Each path is a suggested order of lessons. Go at your own pace,
              with no sign-up.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
          {PATHS.map((card, index) => (
            <Reveal key={card.title} delay={index * 50}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[398/249] w-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1400px) 400px, (min-width: 1024px) 31vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 min-[1400px]:p-[22px]">
                  <div>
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

                  <p className="mt-4 text-[13px] font-bold leading-[17.76px] text-[#7A5A00]">
                    Lessons in preparation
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
