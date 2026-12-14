import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SUMMARY_ROWS = [
  { label: "Change", value: "[Named metric, two windows]" },
  { label: "Denominator", value: "[Defined]" },
  { label: "Dates", value: "[Both windows · zone]" },
  { label: "Data maturity", value: "[Final / preliminary]" },
  { label: "Alternatives", value: "[Hypotheses, unproven]" },
];

/** Section 12 — HANDOUT (A summary that’s safe to copy) */
export default function Handout() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,539fr)_minmax(0,613fr)] lg:gap-14 xl:gap-[88px]">
          <Reveal className="overflow-visible">
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Taking it to the board
              </p>
              <SplitText
                as="h2"
                lines={["A summary that’s safe to", "copy"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px] xl:w-[575px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px] xl:w-[595px]">
                Anything shared carries its denominator, dates and limits with
                <br className="hidden md:inline" /> it, so a slide can’t
                overstate attribution. Private exports are
                <br className="hidden md:inline" /> never offered on this page.
              </p>

              <div
                className="relative mt-2 h-[220px] w-full overflow-hidden rounded-[28px] sm:h-[260px]"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, #0F5058 0%, #07282C 100%)",
                }}
              >
                <Image
                  src="/images/explain-visibility-changes/handout-colleagues.png"
                  alt="Colleagues discussing a report at a table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 539px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div
              aria-label="Specimen shareable summary"
              className="relative flex flex-col gap-5 overflow-hidden rounded-bl-[28px] rounded-br-[28px] rounded-tl-[6px] rounded-tr-[28px] border border-[#DCE8E8] bg-white p-7 shadow-[0_24px_60px_0_rgba(7,40,44,0.12)] sm:p-9"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 size-11 rounded-tr-[28px]"
                style={{
                  backgroundImage:
                    "linear-gradient(225deg, #FFFFFF 50%, #E0F4F1 50%)",
                }}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 pr-8">
                <h3 className="text-[21px] font-bold leading-[26.77px] text-[#07282C]">
                  Visibility change summary
                </h3>
                <span className="inline-flex h-[27px] items-center rounded-full border border-[#F0D58F] bg-[#FFF6E0] px-2.5 py-[5px] text-[12px] font-bold leading-[15.3px] text-[#8F6209]">
                  Specimen
                </span>
              </div>

              <dl className="grid grid-cols-[110px_1fr] gap-x-4 gap-y-[13px]">
                {SUMMARY_ROWS.map((row) => (
                  <div key={row.label} className="contents">
                    <dt className="text-[15px] leading-[19.12px] text-[#4A5F62]">
                      {row.label}
                    </dt>
                    <dd className="text-[15px] font-semibold leading-[19.12px] text-[#07282C]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex items-start gap-2.5 rounded-[12px] bg-[#FFF6E0] px-4 py-[14px]">
                <Image
                  src="/images/explain-visibility-changes/icons/handout-warning.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-[2px] size-[18px] shrink-0"
                />
                <p className="text-[14px] leading-[21px] text-[#5C4207]">
                  Source limits travel with this summary. No private account,
                  <br className="hidden sm:inline" /> identifier or export is
                  included.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
