import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const AI_CARDS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Indexing & retrieval",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Finding and quoting relevant passages. This may
        </span>
        <br className="hidden lg:inline" /> be permitted where display rights
        exist.
      </>
    ),
    image: "/images/data-rights-and-licensing/ai-1.png",
    icon: "/images/data-rights-and-licensing/icons/ai-1.svg",
  },
  {
    title: "Inference & caching",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Generating answers and holding results for a
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          while. Copies and embeddings stay within the
        </span>
        <br className="hidden lg:inline" /> grant&apos;s limits.
      </>
    ),
    image: "/images/data-rights-and-licensing/ai-2.png",
    icon: "/images/data-rights-and-licensing/icons/ai-2.svg",
  },
  {
    title: "Training & redistribution",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Using data to train models, or passing it on,
        </span>
        <br className="hidden lg:inline" /> needs explicit rights that are
        never assumed.
      </>
    ),
    image: "/images/data-rights-and-licensing/ai-3.png",
    icon: "/images/data-rights-and-licensing/icons/ai-3.svg",
  },
];

/** Section 10 — AI & model use (Retrieval, inference and training are different rights) */
export default function AiModelUse() {
  return (
    <section
      id="ai-model-use"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / AI &amp; model use
              </p>

              <SplitText
                as="h2"
                lines={[
                  "Retrieval, inference and",
                  "training are different rights",
                ]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13px] leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                Permission to index or retrieve a source doesn&apos;t imply
                permission to
              </span>
              <br className="hidden lg:inline" />{" "}
              <span className="lg:whitespace-nowrap">
                train on it. We don&apos;t assume whether training is allowed,
                ruled out or
              </span>
              <br className="hidden lg:inline" /> done by ZoiQuest.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3 min-[1400px]:gap-6">
          {AI_CARDS.map((card, index) => (
            <Reveal key={card.title} delay={index * 60}>
              <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[20px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 1400px) 397px, (min-width: 1024px) 31vw, 100vw"
                  className="pointer-events-none object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 68%)",
                  }}
                />

                <div className="relative z-10 p-5 min-[1400px]:p-7">
                  <span className="flex size-11 items-center justify-center rounded-[12px] bg-white/[0.14]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-4 text-[18px] font-bold leading-[24px] text-white min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-[11px] leading-[18.5px] tracking-[-0.015em] text-[#D2E6E6] min-[1400px]:text-[13px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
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
