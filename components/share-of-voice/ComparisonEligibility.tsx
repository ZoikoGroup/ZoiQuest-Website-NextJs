import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/share-of-voice/icons/";

const COMPARABLE_ITEMS = [
  "Same market and language",
  "Comparable engine and observation family",
  "Same universe and entity-mapping version",
  "Consistent time window and weighting",
  "Both windows entitled and complete enough",
];

const NOT_COMPARABLE_ITEMS = [
  "Different country or language: pair rejected",
  "Different source or surface: no merged share",
  "Cohort mismatch: version banner shown",
  "Incompatible periods: no trend arrows",
  "Restricted data: no unmarked cache reused",
];

/** Section 8 — Comparison eligibility (Can these two views be compared?) */
export default function ComparisonEligibility() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[920px] flex-col items-center gap-[15px] text-center">
            <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
              / Comparison eligibility
            </p>
            <SplitText
              as="h2"
              text="Can these two views be compared?"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[740px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Two outcomes, side by side. Different methods cannot be combined
              into one percentage.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-[32px] border border-[#00C8B8] bg-white p-7">
              <div className="flex items-center gap-2.5 border-b border-black/20 pb-2">
                <Image
                  src={`${ICON}eligibility-comparable.svg`}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px] shrink-0"
                />
                <h3 className="text-2xl font-bold leading-[31.2px] tracking-[-0.01em] text-[#07282C]">
                  Comparable
                </h3>
              </div>

              <ul className="mt-3.5 flex flex-col gap-2.5">
                {COMPARABLE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] leading-6 text-[#07282C]"
                  >
                    <Image
                      src={`${ICON}eligibility-check.svg`}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="h-full rounded-[32px] border border-dashed border-[#DCE8E8] bg-white p-7">
              <div className="flex items-center gap-2.5 border-b border-black/20 pb-2">
                <Image
                  src={`${ICON}eligibility-not-comparable.svg`}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px] shrink-0"
                />
                <h3 className="text-2xl font-bold leading-[31.2px] tracking-[-0.01em] text-[#07282C]">
                  Not comparable
                </h3>
              </div>

              <ul className="mt-3.5 flex flex-col gap-2.5">
                {NOT_COMPARABLE_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] leading-6 text-[#07282C]"
                  >
                    <Image
                      src={`${ICON}eligibility-blocked.svg`}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <span>{item}</span>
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
