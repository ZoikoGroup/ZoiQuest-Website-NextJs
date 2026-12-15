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
    title: "SEO/AEO checklists",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Step-by-step checks to pair with
        </span>
        <br className="hidden xl:inline" /> these templates.
      </>
    ),
    image: "/images/tools-templates/rel-checklists.webp",
    href: "#checklists",
  },
  {
    tag: "LEARN",
    title: "Learning library",
    description: "Tutorials and worked examples.",
    image: "/images/tools-templates/rel-library.webp",
    href: "/learning-library",
  },
  {
    tag: "LEARN",
    title: "AI search glossary",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Plain definitions of the terms used
        </span>
        <br className="hidden xl:inline" /> here.
      </>
    ),
    image: "/images/tools-templates/rel-glossary.webp",
    href: "#ai-search-glossary",
  },
  {
    tag: "GET HELP",
    title: "Documentation",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          How to use ZoiQuest&apos;s own
        </span>
        <br className="hidden xl:inline" /> features.
      </>
    ),
    image: "/images/tools-templates/rel-docs.webp",
    href: "/documentation",
  },
];

/** Section 13 — Related resources (Keep going) */
export default function KeepGoing() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Related resources
            </p>

            <SplitText
              as="h2"
              text="Keep going"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[540px] text-[15px] leading-[26px] text-[#51696B] lg:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              Templates work best alongside the checklists and guides.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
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

                    <h3 className="mt-3.5 text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                      {card.title}
                    </h3>

                    <p className="mt-3.5 text-[13.5px] font-normal leading-[21.5px] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[24px]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-[16px] font-bold leading-[21.86px] text-[#0A6B66]">
                    <span>Visit</span>
                    <Image
                      src="/images/tools-templates/icons/card-arrow.svg"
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
