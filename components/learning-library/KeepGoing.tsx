import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RESOURCES: {
  tag: string;
  title: string;
  description: ReactNode;
  image: string;
  href: string;
}[] = [
  {
    tag: "GUIDES & TOOLS",
    title: "Templates",
    description: "Put what you learn into practice.",
    image: "/images/learning-library/practice-templates.webp",
    href: "#templates",
  },
  {
    tag: "GUIDES & TOOLS",
    title: "SEO/AEO checklists",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Step-by-step checks for your
        </span>
        <br className="hidden lg:inline" /> pages.
      </>
    ),
    image: "/images/learning-library/practice-checklists.webp",
    href: "#checklists",
  },
  {
    tag: "LEARN",
    title: "AI search glossary",
    description: "Plain definitions of every term.",
    image: "/images/learning-library/practice-glossary.webp",
    href: "#ai-search-glossary",
  },
  {
    tag: "GET HELP",
    title: "Documentation",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          How to use ZoiQuest&apos;s own
        </span>
        <br className="hidden lg:inline" /> features.
      </>
    ),
    image: "/images/learning-library/practice-docs.webp",
    href: "/documentation",
  },
];

/** Section 14 — Keep going (Put it into practice) */
export default function KeepGoing() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Keep going
            </p>

            <SplitText
              as="h2"
              text="Put it into practice"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[500px] text-[15px] leading-[26px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              Pair lessons with the templates and checklists.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 min-[1400px]:gap-5">
          {RESOURCES.map((card, index) => (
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

                    <h3 className="mt-3.5 text-[19px] font-bold leading-[25.95px] tracking-normal text-[#0C2E30]">
                      {card.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] font-normal leading-[24px] tracking-normal text-[#51696B]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-[16px] font-bold leading-[21.86px] text-[#0A6B66]">
                    <span>Visit</span>
                    <Image
                      src="/images/learning-library/icons/card-arrow.svg"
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
