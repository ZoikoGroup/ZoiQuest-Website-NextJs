import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RIGHTS: {
  title: string;
  description: ReactNode;
  icon: string;
  dashed?: boolean;
}[] = [
  {
    title: "Access",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Ask what personal data we hold
        </span>
        <br className="hidden xl:inline" /> about you and receive a copy.
      </>
    ),
    icon: "/images/privacy-center/icons/right-1.svg",
  },
  {
    title: "Correction",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Ask for inaccurate or incomplete
        </span>
        <br className="hidden xl:inline" /> data to be fixed.
      </>
    ),
    icon: "/images/privacy-center/icons/right-2.svg",
  },
  {
    title: "Deletion",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Ask for data to be erased, subject
        </span>
        <br className="hidden xl:inline" /> to legal exceptions.
      </>
    ),
    icon: "/images/privacy-center/icons/right-3.svg",
  },
  {
    title: "Portability",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Receive data you provided in a
        </span>
        <br className="hidden xl:inline" /> reusable format.
      </>
    ),
    icon: "/images/privacy-center/icons/right-4.svg",
  },
  {
    title: "Restriction",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Ask us to limit how your data is
        </span>
        <br className="hidden xl:inline" /> used while an issue is resolved.
      </>
    ),
    icon: "/images/privacy-center/icons/right-5.svg",
  },
  {
    title: "Objection",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Object to certain processing, such
        </span>
        <br className="hidden xl:inline" /> as direct marketing.
      </>
    ),
    icon: "/images/privacy-center/icons/right-6.svg",
  },
  {
    title: "Something else",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Not sure which applies? Describe
        </span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">
          your question and we&apos;ll route it.
        </span>
      </>
    ),
    icon: "/images/privacy-center/icons/right-7.svg",
    dashed: true,
  },
];

/** Section 04 — Your rights (Rights you may be able to use) */
export default function RightsOverview() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[380px_1fr] xl:grid-cols-[410px_1fr] xl:gap-12 min-[1400px]:grid-cols-[468px_1fr] min-[1400px]:gap-[64px]">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Your rights
              </p>

              <SplitText
                as="h2"
                lines={["Rights you may be", "able to use"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[13px] leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  Which rights apply depends on where you live and on the
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  law that applies. Rights aren&apos;t automatic: lawful
                  grounds,
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  limitations, appeals and complaint routes vary by region.
                </span>
              </p>

              <div className="relative mt-8 aspect-[468/351] w-full overflow-hidden rounded-[20px]">
                <Image
                  src="/images/privacy-center/rights-overview.png"
                  alt="Understanding your privacy rights"
                  fill
                  sizes="(min-width: 1400px) 468px, (min-width: 1024px) 410px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {RIGHTS.map((card) => (
                <div
                  key={card.title}
                  className={`flex min-h-[122px] items-start gap-3.5 rounded-[16px] border p-4 min-[1400px]:p-[22px] ${
                    card.dashed
                      ? "border-dashed border-[#BFD3D3] bg-[#FBFDFD]"
                      : "border-[#E3ECEC] bg-white"
                  }`}
                >
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] ${
                      card.dashed ? "bg-[#F4F8F8]" : "bg-[#E2F7F4]"
                    }`}
                  >
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-[18px] tracking-[-0.018em] text-[#51696B] min-[1400px]:text-[13px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.01em]">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}

              <div className="flex min-h-[122px] items-start gap-3.5 rounded-[16px] bg-[#E2F7F4] p-4 min-[1400px]:p-[22px]">
                <Image
                  src="/images/privacy-center/icons/right-info.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="mt-0.5 size-[22px] shrink-0"
                />
                <p className="text-[11px] leading-[18px] tracking-[-0.018em] text-[#0C2E30] min-[1400px]:text-[13px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.01em]">
                  <span className="xl:whitespace-nowrap">
                    These examples aren&apos;t a legal verdict
                  </span>
                  <br className="hidden xl:inline" />{" "}
                  <span className="xl:whitespace-nowrap">
                    on your situation. We confirm eligibility
                  </span>
                  <br className="hidden xl:inline" /> once we review your
                  request.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
