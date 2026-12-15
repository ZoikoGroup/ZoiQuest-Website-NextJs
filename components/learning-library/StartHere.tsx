import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LESSONS: {
  step: string;
  title: ReactNode;
  description: ReactNode;
  icon: string;
  highlighted?: boolean;
}[] = [
  {
    step: "01",
    title: (
      <>
        Crawling,
        <br />
        indexing and
        <br />
        ranking
      </>
    ),
    description: (
      <>
        <span className="xl:whitespace-nowrap">Three different stages,</span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">and how to tell them</span>
        <br className="hidden xl:inline" /> apart.
      </>
    ),
    icon: "/images/learning-library/icons/start-1.svg",
  },
  {
    step: "02",
    title: (
      <>
        What is an
        <br />
        answer engine?
      </>
    ),
    description: (
      <>
        <span className="xl:whitespace-nowrap">Snippets, generated</span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">answers and citations</span>
        <br className="hidden xl:inline" /> compared.
      </>
    ),
    icon: "/images/learning-library/icons/start-2.svg",
  },
  {
    step: "03",
    title: (
      <>
        Generative
        <br />
        discovery and
        <br />
        uncertainty
      </>
    ),
    description: (
      <>
        <span className="xl:whitespace-nowrap">Why AI results vary by</span>
        <br className="hidden xl:inline" /> platform and over time.
      </>
    ),
    icon: "/images/learning-library/icons/start-3.svg",
  },
  {
    step: "04",
    title: (
      <>
        Source
        <br />
        provenance and
        <br />
        confidence
      </>
    ),
    description: (
      <>
        <span className="xl:whitespace-nowrap">Check who made a</span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">claim and how current it</span>
        <br className="hidden xl:inline" /> is.
      </>
    ),
    icon: "/images/learning-library/icons/start-4.svg",
    highlighted: true,
  },
];

/** Section 06 — Start here (A beginner path in four lessons) */
export default function StartHere() {
  return (
    <section
      id="start-here"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Start here
              </p>

              <SplitText
                as="h2"
                lines={["A beginner path in four", "lessons"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28.05px]">
              <span className="min-[1400px]:whitespace-nowrap">
                The suggested first steps for anyone new to search and AI
                visibility.
              </span>
              <br className="hidden min-[1400px]:inline" /> Each opens once
              it&apos;s published.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr] min-[1400px]:grid-cols-[339px_1fr] min-[1400px]:gap-6">
          <Reveal>
            <div className="relative aspect-[339/260] h-full min-h-[240px] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/learning-library/beginner-path.webp"
                alt="Beginner path in four lessons"
                fill
                sizes="(min-width: 1400px) 339px, (min-width: 1024px) 300px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {LESSONS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 50}>
                <li
                  className={`flex h-full min-h-[260px] flex-col rounded-[16px] border p-4 min-[1400px]:p-[22px] ${
                    item.highlighted
                      ? "border-[#10535A] bg-[#10535A]"
                      : "border-[#E3ECEC] bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] ${
                        item.highlighted ? "bg-white/[0.14]" : "bg-[#E2F7F4]"
                      }`}
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px]"
                      />
                    </span>

                    <span
                      className={`text-[14px] font-bold leading-[19.12px] ${
                        item.highlighted ? "text-[#B7E4DF]" : "text-[#0A6B66]"
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3
                    className={`mt-3 text-[18px] font-bold leading-[24px] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px] ${
                      item.highlighted ? "text-white" : "text-[#0C2E30]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-[14px] leading-[21px] tracking-normal min-[1400px]:text-[15px] min-[1400px]:leading-[22.5px] ${
                      item.highlighted ? "text-[#D2E6E6]" : "text-[#51696B]"
                    }`}
                  >
                    {item.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
