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
    tag: "01 · SECURITY",
    title: "Security overview",
    description: "Control families, evidence status and assurance.",
    image: "/images/tenant-isolation/related-1.png",
    href: "/security-overview",
  },
  {
    tag: "02 · DATA",
    title: "Tenant isolation",
    description: (
      <>
        How data is handled, retained, deleted and
        <br className="hidden xl:inline" /> restored.
      </>
    ),
    image: "/images/tenant-isolation/related-2.png",
    href: "/tenant-isolation",
  },
  {
    tag: "03 - PRIVACY",
    title: "Privacy center",
    description: "Notices, consent and individual rights requests.",
    image: "/images/tenant-isolation/related-3.png",
    href: "/privacy-center",
  },
];

/** Section 11 — Related trust topics (Continue your review) */
export default function RelatedTopics() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Related trust topics
            </p>

            <SplitText
              as="h2"
              text="Continue your review"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[740px] text-[15px] leading-[25px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px] min-[1400px]:tracking-normal">
              <span className="md:whitespace-nowrap">
                Assurance, data handling and privacy rights each have their own
                page, so nothing
              </span>
              <br className="hidden md:inline" /> is duplicated here.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-[64px] lg:grid-cols-3">
          {RELATED.map((card, index) => (
            <Reveal key={card.title} delay={index * 60}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-colors hover:border-[#00C8B8]"
              >
                <div className="relative aspect-[395/222] w-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1280px) 395px, (min-width: 1024px) 30vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.1em] text-[#0A6B66]">
                      {card.tag}
                    </p>

                    <h3 className="mt-4 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      {card.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-6 text-[#51696B]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-[16px] font-bold leading-[21.86px] text-[#0A6B66]">
                    <span>Read the page</span>
                    <Image
                      src="/images/tenant-isolation/icons/related-arrow.svg"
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
