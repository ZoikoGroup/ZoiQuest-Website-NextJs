import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const REASONS = [
  {
    icon: "/images/compare-countries/icons/fail-unavailable.svg",
    title: "Unavailable",
    text: "Nothing exists for this selection.",
  },
  {
    icon: "/images/compare-countries/icons/fail-incomplete.svg",
    title: "Incomplete",
    text: "Only part of the evidence is there.",
  },
  {
    icon: "/images/compare-countries/icons/fail-stale.svg",
    title: "Stale",
    text: "Older than the freshness allowed.",
  },
  {
    icon: "/images/compare-countries/icons/fail-disallowed.svg",
    title: "Disallowed",
    text: "Rights don’t permit this use.",
  },
  {
    icon: "/images/compare-countries/icons/fail-blocked.svg",
    title: "Blocked",
    text: "The pieces don’t line up.",
  },
];

/** Section 11 — FAILURE STATES (Five reasons, one clear explanation) */
export default function FailureStates() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 xl:gap-[88px]">
          <Reveal>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
                / When a comparison can’t be shown
              </p>
              <SplitText
                as="h2"
                lines={["Five reasons, one clear", "explanation"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
              />

              <div className="mt-2 flex flex-col">
                {REASONS.map((item, i) => (
                  <div
                    key={item.title}
                    className={`flex items-start gap-4 py-[18px] ${
                      i > 0 ? "border-t border-white/[0.16]" : ""
                    }`}
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[rgba(0,200,184,0.14)]">
                      <Image
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px]"
                      />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-white">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-6 text-white/80">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div
              role="status"
              className="flex flex-col items-start gap-4 rounded-[28px] bg-white p-7 shadow-[0_28px_70px_0_rgba(7,40,44,0.14)] sm:p-9"
            >
              <span className="flex size-12 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                <Image
                  src="/images/compare-countries/icons/fail-status.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>

              <h3 className="text-[24px] font-bold leading-[31.2px] tracking-[-0.01em] text-white">
                Comparison unavailable
              </h3>

              <p className="text-[17px] leading-[27.2px] text-[#4A5F62]">
                A comparison cannot be displayed for this selection because
                <br className="hidden sm:inline" /> the evidence is missing, not
                permitted, out of date or not
                <br className="hidden sm:inline" /> comparable. Review coverage
                and methodology, or adjust the
                <br className="hidden sm:inline" /> scope.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#coverage-grid"
                  className="inline-flex h-[46px] items-center justify-center rounded-full bg-[#00C8B8] px-[23px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                >
                  Review coverage
                </Link>
                <Link
                  href="/#data-methodology"
                  className="inline-flex h-[46px] items-center justify-center rounded-full border border-[#DCE8E8] bg-white px-[23px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors hover:border-[#9FB6B8]"
                >
                  Read methodology
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
