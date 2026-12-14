import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const OWNED_CHIPS = ["Canonical", "Overlap", "Coverage"];
const OBSERVED_CHIPS = ["Organic", "AI answer", "Paid", "Commerce"];

/** Section 07 — OWNED VS SEARCH (An inventory isn’t a ranking) */
export default function OwnedVsSearch() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Owned content vs search presence
            </p>
            <SplitText
              as="h2"
              text="An inventory isn’t a ranking"
              className="mt-3.5 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[760px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              What you publish and what search shows are different records, and
              each is read
              <br className="hidden lg:inline" /> on its own.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-6 lg:mt-16 lg:grid-cols-[1fr_72px_1fr] lg:gap-0">
          <Reveal>
            <article className="flex h-full min-h-[270px] flex-col rounded-[24px] border border-[#DCE8E8] bg-white p-7 sm:p-[37px]">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                <Image
                  src="/images/identify-keyword-gaps/icons/owned-pages.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>

              <h3 className="mt-4 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                Owned pages
              </h3>

              <p className="mt-4 text-[15px] leading-6 text-[#4A5F62]">
                Canonicalized pages, overlaps and existing coverage. No live
                crawler is claimed.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {OWNED_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-3 text-[13px] font-bold leading-[16.57px] text-[#10535A]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <div className="flex items-center justify-center">
            <Image
              src="/images/identify-keyword-gaps/icons/owned-vs-arrows.svg"
              alt=""
              width={36}
              height={36}
              unoptimized
              className="size-9 rotate-90 lg:rotate-0"
            />
          </div>

          <Reveal delay={100}>
            <article className="flex h-full min-h-[270px] flex-col rounded-[24px] border border-[#DCE8E8] bg-white p-7 sm:p-[37px]">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                <Image
                  src="/images/identify-keyword-gaps/icons/owned-observed.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>

              <h3 className="mt-4 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                Observed results
              </h3>

              <p className="mt-4 text-[15px] leading-6 text-[#4A5F62]">
                What a dated sample of a surface actually showed. One snapshot
                is not a universal ranking.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {OBSERVED_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-3 text-[13px] font-bold leading-[16.57px] text-[#10535A]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-12 flex items-start gap-4 rounded-[20px] bg-[#10535A] px-7 py-6 sm:items-center sm:px-8 lg:mt-16">
            <Image
              src="/images/identify-keyword-gaps/icons/owned-info.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
              className="mt-0.5 size-[22px] shrink-0 sm:mt-0"
            />
            <p className="text-[16px] leading-6 text-white">
              <strong className="font-bold">No combined score.</strong> Organic,
              AI answer, paid and commerce evidence stay in separate families,
              and an inferred opportunity is never guaranteed traffic.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
