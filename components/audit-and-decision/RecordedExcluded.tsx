import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const MAY_BE_RECORDED: { text: ReactNode; icon: string }[] = [
  {
    text: (
      <>
        <strong className="font-bold">Actor</strong>, pseudonymous where
        possible
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-yes-1.svg",
  },
  {
    text: (
      <>
        <strong className="font-bold">Object class</strong>, not its private
        content
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-yes-2.svg",
  },
  {
    text: (
      <>
        <strong className="font-bold">Rule version</strong> and reason category
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-yes-3.svg",
  },
  {
    text: (
      <>
        <strong className="font-bold">Decision</strong>: allow, deny or review
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-yes-4.svg",
  },
  {
    text: (
      <>
        <strong className="font-bold">Timestamps</strong>: when it happened and
        when it was observed
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-yes-5.svg",
  },
  {
    text: (
      <>
        <strong className="font-bold">Provenance</strong> references and{" "}
        <strong className="font-bold">effect status</strong>
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-yes-6.svg",
  },
];

const NEVER_RECORDED: { text: ReactNode; icon: string }[] = [
  {
    text: (
      <>
        <strong className="font-bold">Secrets</strong>, tokens and credentials
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-no-1.svg",
  },
  {
    text: <strong className="font-bold">Authentication headers</strong>,
    icon: "/images/audit-and-decision/icons/rec-no-2.svg",
  },
  {
    text: <strong className="font-bold">Raw private prompts</strong>,
    icon: "/images/audit-and-decision/icons/rec-no-3.svg",
  },
  {
    text: (
      <>
        <strong className="font-bold">Hidden model reasoning</strong>, which we
        never claim to capture
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-no-4.svg",
  },
  {
    text: (
      <>
        <strong className="font-bold">Personal data</strong> the record
        doesn&apos;t need
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-no-5.svg",
  },
  {
    text: (
      <>
        Anything flagged <strong className="font-bold">withheld</strong> at the
        source
      </>
    ),
    icon: "/images/audit-and-decision/icons/rec-no-6.svg",
  },
];

/** Section 03 — Recorded vs excluded (Enough context to explain, nothing that shouldn't be kept) */
export default function RecordedExcluded() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Recorded vs excluded
            </p>

            <SplitText
              as="h2"
              lines={[
                "Enough context to explain, nothing",
                "that shouldn't be kept",
              ]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[740px] text-[15px] leading-[25px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.005em]">
              <span className="lg:whitespace-nowrap">
                A record captures the minimum needed to trace a decision.
                Secrets, raw private
              </span>
              <br className="hidden md:inline" /> prompts and hidden model
              reasoning stay out by design.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-[64px] lg:grid-cols-2">
          <Reveal delay={50}>
            <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E3ECEC] bg-white">
              <div className="relative aspect-[606/265] w-full">
                <Image
                  src="/images/audit-and-decision/recorded-1.png"
                  alt="Data fields that may be recorded"
                  fill
                  sizes="(min-width: 1400px) 608px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute bottom-5 left-5 inline-flex h-[34px] items-center gap-2 rounded-full bg-[#10535A] px-3.5 text-[13px] font-bold leading-[17.76px] text-white">
                  <Image
                    src="/images/audit-and-decision/icons/badge-check.svg"
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                    className="size-3.5"
                  />
                  <span>May be recorded</span>
                </span>
              </div>

              <ul className="flex flex-col gap-3 p-6 min-[1400px]:p-7">
                {MAY_BE_RECORDED.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="mt-0.5 size-[18px] shrink-0"
                    />
                    <span className="text-[14px] leading-[22px] text-[#0C2E30] min-[1400px]:text-[15px] min-[1400px]:leading-[22.5px]">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={110}>
            <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E3ECEC] bg-white">
              <div className="relative aspect-[606/265] w-full">
                <Image
                  src="/images/audit-and-decision/recorded-2.png"
                  alt="Data never recorded in audit logs"
                  fill
                  sizes="(min-width: 1400px) 608px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute bottom-5 left-5 inline-flex h-[34px] items-center gap-2 rounded-full bg-[#8A3A12] px-3.5 text-[13px] font-bold leading-[17.76px] text-white">
                  <Image
                    src="/images/audit-and-decision/icons/badge-ban.svg"
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                    className="size-3.5"
                  />
                  <span>Never recorded</span>
                </span>
              </div>

              <ul className="flex flex-col gap-3 p-6 min-[1400px]:p-7">
                {NEVER_RECORDED.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="mt-0.5 size-[18px] shrink-0"
                    />
                    <span className="text-[14px] leading-[22px] text-[#0C2E30] min-[1400px]:text-[15px] min-[1400px]:leading-[22.5px]">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
