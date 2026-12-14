import { Fragment } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    icon: "/images/quality-limitations/icons/corr-intake.svg",
    title: "Intake",
    description: "A clear route to report a suspected quality issue.",
  },
  {
    icon: "/images/quality-limitations/icons/corr-escalation.svg",
    title: "Escalation",
    description: "From report to review to a tracked resolution.",
  },
  {
    icon: "/images/quality-limitations/icons/corr-withdrawal.svg",
    title: "Withdrawal",
    description: "A way to withdraw or correct a published figure.",
  },
  {
    icon: "/images/quality-limitations/icons/corr-changelog.svg",
    title: "Change log",
    description: "How to see when and why a measurement changed.",
  },
];

/** Section 12 — When something's wrong (Corrections, handled openly) */
export default function CorrectionsProcess() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">When something’s wrong</span>
            </p>
            <SplitText
              as="h2"
              text="Corrections, handled openly"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[785px] text-lg leading-7 text-[#BFE0DC] sm:text-[20px] sm:leading-[32px]">
              A quality process is only credible if mistakes can be raised and
              fixed. This is the path a suspected issue follows.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-4 lg:mt-16 lg:flex-row lg:items-stretch lg:gap-0">
          {STEPS.map((step, idx) => (
            <Fragment key={step.title}>
              <Reveal delay={idx * 70} className="lg:flex-1">
                <article className="flex h-full min-h-[165px] flex-col rounded-[16px] border border-white/[0.12] bg-white/[0.05] px-6 py-7">
                  <Image
                    src={step.icon}
                    alt=""
                    width={24}
                    height={24}
                    unoptimized
                    className="size-6 shrink-0"
                  />
                  <h3 className="mt-3 text-[17px] font-bold leading-[18.36px] tracking-[-0.018em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[21.7px] text-[#EAFFF9]/[0.72]">
                    {step.description}
                  </p>
                </article>
              </Reveal>

              {idx < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden w-[38px] shrink-0 items-center justify-center lg:flex"
                >
                  <Image
                    src="/images/quality-limitations/icons/corr-arrow.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
