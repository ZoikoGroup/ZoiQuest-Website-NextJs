import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROWS: {
  status: string;
  badgeClass: string;
  country: string;
  language: string;
  surface: ReactNode;
  period: ReactNode;
  asOf: ReactNode;
  limitation: ReactNode;
}[] = [
  {
    status: "Covered",
    badgeClass: "bg-[#E0F4F1] text-[#10535A]",
    country: "United States",
    language: "English (US)",
    surface: (
      <>
        Google
        <br />
        Search
      </>
    ),
    period: (
      <>
        01–30 Nov
        <br />
        2026
      </>
    ),
    asOf: (
      <>
        05 Dec 2026,
        <br />
        14:30 UTC
      </>
    ),
    limitation: (
      <>
        Approved sample;
        <br />
        desktop results only
      </>
    ),
  },
  {
    status: "Limited",
    badgeClass: "bg-[#FBF3DF] text-[#7A5200]",
    country: "United States",
    language: "English (US)",
    surface: (
      <>
        Google
        <br />
        Search
      </>
    ),
    period: (
      <>
        01–30 Nov
        <br />
        2026
      </>
    ),
    asOf: (
      <>
        05 Dec 2026,
        <br />
        14:30 UTC
      </>
    ),
    limitation: (
      <>
        Approved sample;
        <br />
        desktop results only
      </>
    ),
  },
  {
    status: "Preliminary",
    badgeClass: "bg-[#E1E7FB] text-[#2F458F]",
    country: "United States",
    language: "English (US)",
    surface: (
      <>
        Google
        <br />
        Search
      </>
    ),
    period: (
      <>
        01–30 Nov
        <br />
        2026
      </>
    ),
    asOf: (
      <>
        05 Dec 2026,
        <br />
        14:30 UTC
      </>
    ),
    limitation: (
      <>
        Approved sample;
        <br />
        desktop results only
      </>
    ),
  },
  {
    status: "Stale or paused",
    badgeClass: "bg-[#F7DCD9] text-[#8C2F29]",
    country: "United States",
    language: "English (US)",
    surface: (
      <>
        Google
        <br />
        Search
      </>
    ),
    period: (
      <>
        01–30 Nov
        <br />
        2026
      </>
    ),
    asOf: (
      <>
        05 Dec 2026,
        <br />
        14:30 UTC
      </>
    ),
    limitation: (
      <>
        Approved sample;
        <br />
        desktop results only
      </>
    ),
  },
];

/** Section 08 — Directory specimen (What a coverage record would show) */
export default function DirectorySpecimen() {
  return (
    <section id="directory" className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Directory specimen
              </p>
              <SplitText
                as="h2"
                lines={["What a coverage record", "would show"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Placeholder rows to show the structure. This is not a coverage
                record, and no market is listed.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="relative mt-12 overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white px-2.5 pb-6 pt-9 lg:mt-16">
            <span className="absolute right-5 top-0 inline-flex h-[26px] items-center rounded-b-[12px] bg-[#00C8B8] px-3.5 text-[11px] font-bold uppercase leading-[14.02px] tracking-[0.08em] text-[#07282C]">
              Specimen · not a coverage record
            </span>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#DCE8E8] text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.08em] text-[#0A766F]">
                    <th className="w-[19%] px-[18px] py-4">Status</th>
                    <th className="w-[13.5%] px-[18px] py-4">Country</th>
                    <th className="w-[14.5%] px-[18px] py-4">Language</th>
                    <th className="w-[12.5%] px-[18px] py-4">Surface</th>
                    <th className="w-[11%] px-[18px] py-4">Period</th>
                    <th className="w-[13.5%] px-[18px] py-4">As of</th>
                    <th className="w-[16%] px-[18px] py-4">Limitation</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row, idx) => (
                    <tr
                      key={row.status}
                      className={
                        idx < ROWS.length - 1
                          ? "border-b border-[#DCE8E8] align-top"
                          : "align-top"
                      }
                    >
                      <td className="px-[18px] py-4">
                        <span
                          className={`inline-flex h-[29px] items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-bold leading-[16.57px] ${row.badgeClass}`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-[18px] py-4 text-[15px] leading-[19.12px] text-[#4A5F62]">
                        {row.country}
                      </td>
                      <td className="px-[18px] py-4 text-[15px] leading-[19.12px] text-[#4A5F62]">
                        {row.language}
                      </td>
                      <td className="px-[18px] py-4 text-[15px] leading-[19.12px] text-[#4A5F62]">
                        {row.surface}
                      </td>
                      <td className="px-[18px] py-4 text-[15px] leading-[19.12px] text-[#4A5F62]">
                        {row.period}
                      </td>
                      <td className="px-[18px] py-4 text-[15px] leading-[19.12px] text-[#4A5F62]">
                        {row.asOf}
                      </td>
                      <td className="whitespace-nowrap px-[18px] py-4 text-[15px] leading-[19.12px] text-[#4A5F62]">
                        {row.limitation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative mt-8 aspect-[1240/394] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
            <Image
              src="/images/coverage-and-freshness/directory-charts.png"
              alt="Charts on a laptop"
              fill
              sizes="(min-width: 1400px) 1240px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
