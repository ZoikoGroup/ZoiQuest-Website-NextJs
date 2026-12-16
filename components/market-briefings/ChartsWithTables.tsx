import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TABLE_ROWS = [
  { period: "[MONTH 1]", index: "[INDEX]", status: "[MISSING FLAG]" },
  { period: "[MONTH 2]", index: "[INDEX]", status: "[MISSING FLAG]" },
  { period: "[MONTH 3]", index: "[INDEX]", status: "[MISSING FLAG]" },
  { period: "[MONTH 4]", index: "[INDEX]", status: "[MISSING FLAG]" },
];

/** Section 08 — Charts with tables (See the shape, read the exact values) */
export default function ChartsWithTables() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Charts with tables
              </p>

              <SplitText
                as="h2"
                lines={["See the shape, read the", "exact values"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#B7CCCD] xl:text-[16px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
              <span className="xl:whitespace-nowrap">
                Every chart has a written summary and a table beside it, so the
                trend
              </span>
              <br className="hidden xl:inline" /> never relies on reading a
              picture.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-[64px] lg:grid-cols-[minmax(0,658fr)_minmax(0,558fr)]">
          <Reveal className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#1E4448] bg-[#0E3A3F] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[15px] font-bold leading-[20.49px] text-white">
                  M03 &middot; Retail seasonality, [COUNTRY]
                </p>

                <span className="inline-flex h-[26px] items-center rounded-full bg-[#FCD9C4]/[0.12] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#FCD9C4]">
                  ILLUSTRATIVE &middot; NO DATA
                </span>
              </div>

              <div className="my-4 w-full">
                <Image
                  src="/images/market-briefings/icons/chart-illustrative.svg"
                  alt="Illustrative dashed trend line example"
                  width={608}
                  height={207}
                  unoptimized
                  className="h-auto w-full"
                />
              </div>

              <p className="text-[14px] leading-[21px]">
                <strong className="font-bold text-white">Summary:</strong>{" "}
                <span className="text-[#B7CCCD]">
                  [TEXT SUMMARY, ONLY AFTER REVIEW]
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={80} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#1E4448] bg-[#133236] p-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#1E4448] text-[12px] font-bold leading-[16.39px] tracking-[0.08em] text-[#7FA3A5]">
                      <th className="pb-3 pr-3 w-[52%]">PERIOD</th>
                      <th className="pb-3 px-3 w-[20%]">INDEX</th>
                      <th className="pb-3 pl-3 w-[28%]">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="text-[14px] leading-[19.12px]">
                    {TABLE_ROWS.map((row) => (
                      <tr
                        key={row.period}
                        className="border-b border-[#1E4448]"
                      >
                        <td className="py-3 pr-3 text-white">{row.period}</td>
                        <td className="py-3 px-3 text-[#C9DADB]">
                          {row.index}
                        </td>
                        <td className="py-3 pl-3 text-[#C9DADB]">
                          {row.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-[13px] leading-[17.76px] text-[#7FA3A5]">
                A dashed line marks a layout example. No trend has been
                measured.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
