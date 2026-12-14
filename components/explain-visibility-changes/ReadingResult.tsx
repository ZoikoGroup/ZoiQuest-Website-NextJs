import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TABLE_ROWS = [
  { status: "Final" },
  { status: "Final" },
  { status: "Revised" },
  { status: "Preliminary" },
];

const CHECKLIST = [
  {
    icon: "/images/explain-visibility-changes/icons/reading-source.svg",
    text: "Source and property named, never a private token",
  },
  {
    icon: "/images/explain-visibility-changes/icons/reading-coverage.svg",
    text: "Coverage banner: markets, devices, languages",
  },
  {
    icon: "/images/explain-visibility-changes/icons/reading-unknown.svg",
    text: "Unknown is never shown as zero",
  },
];

/** Section 06 — READING THE RESULT (A chart, and the table behind it) */
export default function ReadingResult() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / Reading a result
            </p>
            <SplitText
              as="h2"
              text="A chart, and the table behind it"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[790px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
              Every chart has a table equivalent and a plain-text synopsis, so
              nothing depends
              <br className="hidden md:inline" /> on colour or sight.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          <Reveal delay={80}>
            <div className="flex h-full flex-col justify-between gap-[18px] rounded-[24px] border border-white/12 bg-[#133236] p-7">
              <div className="relative w-full overflow-hidden">
                <Image
                  src="/images/explain-visibility-changes/icons/specimen-chart.svg"
                  alt="Illustrative line chart comparing a baseline period and a comparison period, values hidden"
                  width={550}
                  height={275}
                  unoptimized
                  className="h-auto w-full"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex h-[35px] items-center rounded-full border border-[#F6D28A] px-[14px] py-2 text-[13px] font-bold leading-[16.57px] text-[#F6D28A]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, rgba(242,184,75,0.3) 0px, rgba(242,184,75,0.3) 4px, rgba(242,184,75,0) 4px, rgba(242,184,75,0) 8px)",
                  }}
                >
                  Preliminary
                </span>
                <span className="inline-flex h-[35px] items-center rounded-full border border-white/30 px-[14px] py-2 text-[13px] font-bold leading-[16.57px] text-white">
                  Revised
                </span>
                <span className="inline-flex h-[35px] items-center rounded-full border border-[#00C8B8] bg-[#00C8B8] px-[14px] py-2 text-[13px] font-bold leading-[16.57px] text-[#07282C]">
                  Final
                </span>
                <span className="inline-flex h-[35px] items-center rounded-full border border-dashed border-white/30 px-[14px] py-2 text-[13px] font-bold leading-[16.57px] text-white/70">
                  Unavailable
                </span>
              </div>

              <p className="text-[13px] leading-[16.57px] text-white/70">
                Data maturity is always shown, with the source timestamp.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="flex h-full flex-col justify-between gap-[18px] rounded-[24px] border border-white/12 bg-[#133236] px-7 pb-[38px] pt-7">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <caption className="pb-2.5 text-left text-[13px] font-bold uppercase leading-[16.57px] tracking-[0.06em] text-[#7FF0E4]">
                    Table equivalent (specimen)
                  </caption>
                  <thead>
                    <tr className="border-b border-white/14">
                      <th className="px-2.5 py-3 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-white/65">
                        Date
                      </th>
                      <th className="px-2.5 py-3 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-white/65">
                        Value
                      </th>
                      <th className="px-2.5 py-3 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-white/65">
                        Unit
                      </th>
                      <th className="px-2.5 py-3 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-white/65">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {TABLE_ROWS.map((row, idx) => (
                      <tr key={idx} className="border-b border-white/14">
                        <td className="px-2.5 py-3 text-[15px] leading-[19.12px] text-white">
                          [Date]
                        </td>
                        <td className="px-2.5 py-3 text-[15px] leading-[19.12px] text-white">
                          ████
                        </td>
                        <td className="px-2.5 py-3 text-[15px] leading-[19.12px] text-white">
                          [Unit]
                        </td>
                        <td className="px-2.5 py-3 text-[15px] leading-[19.12px] text-white">
                          {row.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="flex flex-col gap-2.5">
                {CHECKLIST.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-2.5 text-[15px] leading-[19.12px] text-white/88"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="mt-[2px] size-[18px] shrink-0"
                    />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
