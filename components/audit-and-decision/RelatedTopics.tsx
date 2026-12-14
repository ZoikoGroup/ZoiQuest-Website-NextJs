import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RELATED: {
  tag: string;
  title: string;
  description: ReactNode;
  image: string;
  href: string;
}[] = [
  {
    tag: "01 · GOVERNANCE",
    title: "Agent safety",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          How actions are limited, reviewed
        </span>
        <br className="hidden lg:inline" /> and stopped.
      </>
    ),
    image: "/images/audit-and-decision/related-1.png",
    href: "/approve-governed-actions",
  },
  {
    tag: "DATA & METHODOLOGY",
    title: "Source provenance",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Where each observation comes
        </span>
        <br className="hidden lg:inline" /> from.
      </>
    ),
    image: "/images/audit-and-decision/related-2.png",
    href: "/source-provenance",
  },
  {
    tag: "03 · GOVERNANCE",
    title: "Data rights & licensing",
    description: "What data may be used, and how.",
    image: "/images/audit-and-decision/related-3.png",
    href: "/data-methodology",
  },
  {
    tag: "PRIVACY",
    title: "Privacy center",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Notices and personal-data
        </span>
        <br className="hidden lg:inline" /> requests.
      </>
    ),
    image: "/images/audit-and-decision/related-4.png",
    href: "/privacy-center",
  },
];

/** Section 13 — Related trust topics (Follow the trail further) */
export default function RelatedTopics() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Related trust topics
            </p>

            <SplitText
              as="h2"
              text="Follow the trail further"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[700px] text-[15px] leading-[26px] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px] lg:whitespace-nowrap">
              Action limits, source origins and data rights each have their own
              page.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 min-[1400px]:gap-5">
          {RELATED.map((card, index) => (
            <Reveal key={card.title} delay={index * 55}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-colors hover:border-[#00C8B8]"
              >
                <div className="relative aspect-[293/183] w-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1400px) 295px, (min-width: 1024px) 23vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 min-[1400px]:p-6">
                  <div>
                    <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.1em] text-[#0A6B66]">
                      {card.tag}
                    </p>

                    <h3 className="mt-3.5 text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                      {card.title}
                    </h3>

                    <p className="mt-3.5 text-[11.5px] leading-[19px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[14px] min-[1400px]:leading-[22px] min-[1400px]:tracking-[-0.01em]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-[16px] font-bold leading-[21.86px] text-[#0A6B66]">
                    <span>Read</span>
                    <Image
                      src="/images/audit-and-decision/icons/card-arrow.svg"
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
