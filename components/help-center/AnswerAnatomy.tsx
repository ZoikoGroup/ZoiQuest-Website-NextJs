import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/help-center/icons/";

const HIGHLIGHTS = [
  {
    icon: "anat-applies.svg",
    text: "Applies-to: product, version, role and region",
  },
  {
    icon: "anat-stop.svg",
    text: "Stop signs before anything risky",
  },
  {
    icon: "anat-reviewer.svg",
    text: "Reviewer and review date on every answer",
  },
] as const;

const TAGS = ["Applies to: 2.3.56", "All roles", "US"] as const;

const SAFE_CHECKS = [
  "Check you're on the official sign-in address.",
  "Note the exact wording of any error.",
  "Use the official recovery link, never one sent by email you didn't request.",
] as const;

export default function AnswerAnatomy() {
  return (
    <section id="answer-anatomy" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,498px)_1fr] xl:gap-16">
          <div>
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Inside an answer
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Clear about who it's for, and when to stop"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] leading-[1.65] text-[#51696B]">
                Each answer lists what it applies to, safe checks first, the
                signs that mean you should stop, and how to confirm the fix.
              </p>
            </Reveal>

            <ul className="mt-6 space-y-3 pt-2">
              {HIGHLIGHTS.map((item, i) => (
                <Reveal key={item.text} delay={0.05 * i}>
                  <li className="flex items-center gap-3 text-[15px] text-[#0C2E30]">
                    <Image
                      src={`${ICON}${item.icon}`}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.text}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.14}>
            <div className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#51696B]">
                  ANSWER · SPECIMEN
                </span>
                <span className="rounded-full bg-[#F4F8F8] px-3 py-1 text-[12px] font-bold text-[#51696B]">
                  Reviewed [DATE] by [OWNER ROLE]
                </span>
              </div>

              <h3 className="mt-4 text-[24px] font-extrabold leading-[1.2] text-[#0C2E30]">
                I can&apos;t sign in to my account
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#C9D9D9] px-3.5 py-1.5 text-[13px] font-semibold text-[#0C2E30]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-2">
                <p className="text-[14px] font-bold text-[#51696B]">
                  SAFE CHECKS
                </p>
                <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-[1.55] text-[#0C2E30]">
                  {SAFE_CHECKS.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-[12px] bg-[#FCEDE4] px-4 py-3.5 text-[14px] leading-[1.55] text-[#5C2408]">
                <Image
                  src={`${ICON}anat-alert.svg`}
                  alt=""
                  width={18}
                  height={18}
                  className="mt-0.5 h-[18px] w-[18px] shrink-0"
                  aria-hidden="true"
                />
                <p>
                  <strong className="font-bold">Stop if</strong> you&apos;re
                  asked for a code you didn&apos;t request, or see sign-ins you
                  don&apos;t recognise. Report it to security.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-[12px] border border-[#BFDCD9] p-4">
                  <Image
                    src={`${ICON}anat-success.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <h4 className="mt-1.5 text-[14px] font-bold text-[#0C2E30]">
                    It worked if
                  </h4>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[#0C2E30]">
                    You reach your workspace home page.
                  </p>
                </div>

                <div className="rounded-[12px] border border-[#C9D9D9] p-4">
                  <Image
                    src={`${ICON}anat-stuck.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  <h4 className="mt-1.5 text-[14px] font-bold text-[#0C2E30]">
                    Still stuck?
                  </h4>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[#0C2E30]">
                    Contact support with the error wording only.
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[13px] text-[#51696B]">
                An illustrative layout. Real steps come from the identity
                owner&apos;s signed recovery process.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
