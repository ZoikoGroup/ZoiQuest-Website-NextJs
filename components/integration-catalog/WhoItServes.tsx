import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const READERS: { title: string; icon: string; question: ReactNode }[] = [
  {
    title: "Evaluator",
    icon: "/images/integration-catalog/icons/reader-1.svg",
    question: (
      <>
        Which integrations are actually available to my
        <br className="hidden xl:inline" /> organization, market and plan?
      </>
    ),
  },
  {
    title: "Solution architect",
    icon: "/images/integration-catalog/icons/reader-2.svg",
    question: (
      <>
        <span className="xl:whitespace-nowrap xl:tracking-[-0.015em]">
          What data flows, directions, schemas and limitations does
        </span>
        <br className="hidden xl:inline" /> each support?
      </>
    ),
  },
  {
    title: "Tenant administrator",
    icon: "/images/integration-catalog/icons/reader-3.svg",
    question: (
      <>
        Who can connect, grant and revoke without affecting
        <br className="hidden xl:inline" /> other tenants?
      </>
    ),
  },
  {
    title: "Integration operator",
    icon: "/images/integration-catalog/icons/reader-4.svg",
    question: (
      <>
        What is the current status, and the recovery path if sync
        <br className="hidden xl:inline" /> or auth fails?
      </>
    ),
  },
];

/** Section 10 — Who the catalog serves (Different readers, different answers) */
export default function WhoItServes() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Who the catalog serves</span>
            </p>

            <SplitText
              as="h2"
              text="Different readers, different answers"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              A good catalog answers each reader’s real question — without
              pretending one badge
              <br className="hidden md:inline" /> covers them all.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
          {READERS.map((reader, index) => (
            <Reveal key={reader.title} delay={index * 60}>
              <div className="flex h-full flex-col rounded-[12px] border border-[#DCE8E8] bg-white p-[19px]">
                <div className="flex items-center gap-[9px]">
                  <Image
                    src={reader.icon}
                    alt=""
                    width={19}
                    height={19}
                    unoptimized
                    className="size-[19px] shrink-0"
                  />
                  <h3 className="text-[15px] font-semibold leading-6 text-[#284648]">
                    {reader.title}
                  </h3>
                </div>

                <p className="mt-1.5 text-[13.5px] leading-[21.6px] text-[#284648]">
                  {reader.question}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
