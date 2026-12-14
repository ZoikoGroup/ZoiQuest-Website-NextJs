import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROWS = [
  {
    left: "[Country · language]",
    middle: "Market and language",
    right: "[Country · language]",
  },
  {
    left: "[Source family]",
    middle: "Source and surface",
    right: "[Source family]",
  },
  {
    left: "[Same window]",
    middle: "Period and zone",
    right: "[Same window]",
  },
  {
    left: "[Defined unit]",
    middle: "Metric family and unit",
    right: "[Defined unit]",
  },
  { left: "████", middle: "Value", right: "████" },
  { left: "[Observed]", middle: "Evidence type", right: "[Modeled]" },
];

/** Section 07 — BUTTERFLY SPECIMEN (What a comparison looks like, with the numbers hidden) */
export default function ButterflySpecimen() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[1208px] flex-col items-center gap-[14.9px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Specimen comparison
            </p>
            <SplitText
              as="h2"
              text="What a comparison looks like, with the numbers hidden"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[700px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Illustrative workflow, not live market data. Every value is
              masked, and no
              <br className="hidden md:inline" /> benchmark is shown.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] lg:mt-16">
            <div className="overflow-x-auto">
              <table
                aria-label="Illustrative side-by-side comparison with masked values"
                className="w-full min-w-[640px] border-collapse text-center"
              >
                <thead>
                  <tr className="h-[61px] bg-[#07282C]">
                    <th className="w-[38.7%] px-4 text-[16px] font-bold leading-[20.4px] text-white">
                      Market A
                    </th>
                    <th className="w-[22.6%] border-x border-[#DCE8E8] bg-[#0B3036] px-4 text-[13px] font-bold uppercase leading-[16.57px] tracking-[0.06em] text-[#7FF0E4]">
                      Disclosed for both
                    </th>
                    <th className="w-[38.7%] px-4 text-[16px] font-bold leading-[20.4px] text-white">
                      Market B
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr
                      key={row.middle}
                      className="h-[66px] border-t border-[#DCE8E8]"
                    >
                      <td className="px-4 text-[16px] leading-[20.4px] text-[#07282C]">
                        {row.left}
                      </td>
                      <td className="border-x border-[#DCE8E8] bg-[#F4F8F8] px-4 text-[13px] font-bold uppercase leading-[16.57px] tracking-[0.06em] text-[#0A766F]">
                        {row.middle}
                      </td>
                      <td className="px-4 text-[16px] leading-[20.4px] text-[#07282C]">
                        {row.right}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-[13px] flex min-h-[72px] items-center gap-4 rounded-[20px] bg-[#10535A] px-8 py-5">
            <Image
              src="/images/compare-countries/icons/butterfly-check.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
              className="size-[22px] shrink-0"
            />
            <p className="text-[16px] leading-6 text-white">
              <strong className="font-bold">
                An accessible table always comes with any chart.
              </strong>{" "}
              Differences are never shown by colour alone, and no cause is
              claimed without evidence.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
