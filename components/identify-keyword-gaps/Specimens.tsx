import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SPECIMENS = [
  {
    label: "Specimen A",
    input:
      "Comparable eligible queries, and owned content has no page that satisfies the intent.",
    classification: (
      <>
        Coverage-gap
        <br className="hidden min-[1400px]:inline" /> candidate
      </>
    ),
    outcome: "Research first, then editorial approval.",
    boxClass: "bg-[#E0F4F1]",
  },
  {
    label: "Specimen B",
    input: "An owned canonical page is confirmed and the result set is valid.",
    classification: "Visibility issue",
    outcome: "Diagnose the page, don’t write a duplicate.",
    boxClass: "bg-[#E0F4F1]",
  },
  {
    label: "Specimen C",
    input:
      "Country, language and result localization differ between the two sets.",
    classification: "Comparison rejected",
    outcome: "Show market-specific findings, no combined score.",
    boxClass: "bg-[#FFF6E0]",
  },
  {
    label: "Specimen D",
    input: "Privacy aggregation hides some queries.",
    classification: "Unknown coverage",
    outcome: "Never stated as “zero demand”.",
    boxClass: "bg-[#FFF6E0]",
  },
];

/** Section 10 — SPECIMENS (Four specimens, four honest outcomes) */
export default function Specimens() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Illustrated scenarios
              </p>
              <SplitText
                as="h2"
                lines={["Four specimens, four", "honest outcomes"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[44px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Each shows how a qualified input leads to a classification. No
                <br className="hidden min-[1400px]:inline" /> search results,
                demand numbers or customer records are
                <br className="hidden min-[1400px]:inline" /> claimed.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {SPECIMENS.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 70}>
              <article className="flex h-full min-h-[390px] flex-col rounded-[20px] border border-[#DCE8E8] bg-white px-[21px] pb-6 pt-[25px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-[25px] items-center rounded-full bg-[#E0F4F1] px-3 text-[12px] font-bold leading-[15.3px] text-[#10535A]">
                    {item.label}
                  </span>
                  <span className="inline-flex h-[25px] items-center rounded-full border border-[#F0D58F] bg-[#FFF6E0] px-2.5 text-[12px] font-bold leading-[15.3px] text-[#8F6209]">
                    Illustrative
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-[12px] font-semibold uppercase leading-[15.3px] tracking-[0.06em] text-[#4A5F62]">
                    Qualified input
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[23.25px] text-[#07282C]">
                    {item.input}
                  </p>
                </div>

                <div className="mt-auto flex flex-col items-center pt-5">
                  <Image
                    src="/images/identify-keyword-gaps/icons/specimen-arrow.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="mb-3.5 size-[22px]"
                  />

                  <div
                    className={`w-full rounded-[16px] px-4 pb-4 pt-4 ${item.boxClass}`}
                  >
                    <p className="text-[12px] font-semibold uppercase leading-[15.3px] tracking-[0.06em] text-[#4A5F62]">
                      Classification
                    </p>
                    <h3 className="mt-1 text-[19px] font-bold leading-[24.23px] text-[#07282C]">
                      {item.classification}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[23.25px] text-[#07282C]">
                      {item.outcome}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <p className="mt-12 text-[13px] leading-[19.5px] text-[#4A5F62] lg:mt-14">
            Every specimen would disclose source family, jurisdiction and
            language, search surface, method date, rights, sample limits and
            reviewer.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
