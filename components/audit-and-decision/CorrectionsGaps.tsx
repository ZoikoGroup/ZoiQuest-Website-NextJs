import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CORRECTIONS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Added corrections",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A correction is a new, linked entry. The earlier state
        </span>
        <br className="hidden lg:inline" /> stays visible.
      </>
    ),
    image: "/images/audit-and-decision/corr-1.png",
    icon: "/images/audit-and-decision/icons/corr-icon-1.svg",
  },
  {
    title: "Sequence gaps",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Missing ranges are flagged as gaps, so a quiet
        </span>
        <br className="hidden lg:inline" /> period isn&apos;t mistaken for
        &ldquo;nothing happened&rdquo;.
      </>
    ),
    image: "/images/audit-and-decision/corr-2.png",
    icon: "/images/audit-and-decision/icons/corr-icon-2.svg",
  },
  {
    title: "Source conflicts",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          When two sources disagree, both are kept and the
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          record is flagged for review, possibly as an
        </span>
        <br className="hidden lg:inline" /> incident.
      </>
    ),
    image: "/images/audit-and-decision/corr-3.png",
    icon: "/images/audit-and-decision/icons/corr-icon-3.svg",
  },
];

/** Section 10 — Corrections & gaps (Mistakes get corrected in the open, never overwritten) */
export default function CorrectionsGaps() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Corrections &amp; gaps
            </p>

            <SplitText
              as="h2"
              lines={["Mistakes get corrected in the open,", "never overwritten"]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[780px] text-[15px] leading-[26px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[16.5px] min-[1400px]:leading-[28px] min-[1400px]:tracking-[-0.005em] lg:whitespace-nowrap">
              When records differ or go missing, the trail says so, and the
              original entry is always kept.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3 min-[1400px]:gap-6">
          {CORRECTIONS.map((card, index) => (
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

                  <p className="mt-3 text-[11px] leading-[18.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13px] min-[1400px]:leading-[22px] min-[1400px]:tracking-[-0.01em]">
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
