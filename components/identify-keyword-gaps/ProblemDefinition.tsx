import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CAN_BE = [
  "A question your audience asks that your site may not answer",
  "A page that exists but is hard to find for its topic",
  "A mismatch between search intent and what a page offers",
];

const IS_NOT = [
  "A simple “missing” label on a phrase",
  "Proof of demand, or guaranteed traffic",
  "A reason to publish before checking what you already own",
];

/** Section 03 — DEFINE (What a keyword gap does, and doesn’t, mean) */
export default function ProblemDefinition() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Define the problem
              </p>
              <SplitText
                as="h2"
                lines={["What a keyword gap", "does, and doesn’t, mean"]}
                className="mt-3.5 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[44px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[535px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                A gap is a reason to look closer, not a verdict. We explain
                <br className="hidden min-[1400px]:inline" /> relevance first,
                before any volume.
              </p>

              <div className="relative mt-8 aspect-[588/280] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
                <Image
                  src="/images/identify-keyword-gaps/define-analyst.png"
                  alt="Analyst reviewing search performance on a monitor"
                  fill
                  sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col gap-5">
              <div className="rounded-[24px] bg-[#E0F4F1] px-8 py-7">
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/identify-keyword-gaps/icons/define-check.svg"
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                    className="size-[26px] shrink-0"
                  />
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    A keyword gap can be
                  </h3>
                </div>

                <ul className="mt-4 flex flex-col gap-3">
                  {CAN_BE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-[23.25px] text-[#07282C]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#00C8B8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] border border-[#DCE8E8] bg-white px-8 py-7">
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/identify-keyword-gaps/icons/define-cross.svg"
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                    className="size-[26px] shrink-0"
                  />
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    A keyword gap is not
                  </h3>
                </div>

                <ul className="mt-4 flex flex-col gap-3">
                  {IS_NOT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-[23.25px] text-[#07282C]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#00C8B8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
