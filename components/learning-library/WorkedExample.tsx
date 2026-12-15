import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LOG_ROWS = [
  {
    query: '"best trail shoes for wide feet"',
    provider: "Provider A",
    date: "2026-11-03 · en-US",
    mentioned: "Yes",
    cited: "No",
    referral: "Unknown",
  },
  {
    query: '"how to waterproof hiking boots"',
    provider: "Provider B",
    date: "2026-11-03 · en-GB",
    mentioned: "No",
    cited: "Yes",
    referral: "Not attributable",
  },
  {
    query: '"Northpeak boots review"',
    provider: "Provider A",
    date: "2026-11-04 · en-US",
    mentioned: "Yes",
    cited: "Yes",
    referral: "1 visit (sample)",
  },
];

const DEFINITIONS = [
  {
    term: "Mention:",
    text: "the answer names the brand.",
    icon: "/images/learning-library/icons/def-mention.svg",
  },
  {
    term: "Citation:",
    text: "the answer links to a page as a source.",
    icon: "/images/learning-library/icons/def-citation.svg",
  },
  {
    term: "Referral:",
    text: "a visit you can actually trace to that link.",
    icon: "/images/learning-library/icons/def-referral.svg",
  },
];

/** Section 08 — Worked example (Mention, citation and referral aren't the same) */
export default function WorkedExample() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Worked example
              </p>

              <SplitText
                as="h2"
                lines={["Mention, citation and referral", "aren't the same"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#B7CCCD] lg:text-[17px] lg:leading-[28.05px]">
              <span className="min-[1400px]:whitespace-nowrap">
                From the lesson &ldquo;Mention vs citation vs referral&rdquo;.
                Classify each
              </span>
              <br className="hidden min-[1400px]:inline" /> observation
              separately, and don&apos;t assume one caused another.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 overflow-hidden rounded-[22px] border border-[#1E4448] bg-[#133236] lg:mt-[64px]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E4448] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/learning-library/icons/example-log.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <p className="text-[13px] font-bold leading-[17.76px] text-white">
                  Observation log · fictional brand &ldquo;Northpeak&rdquo;
                </p>
              </div>

              <span className="inline-flex h-[26px] items-center rounded-full bg-[#FCD9C4]/[0.12] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#FCD9C4]">
                FICTIONAL DATA
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left lg:min-w-0">
                <thead>
                  <tr className="border-b border-[#1E4448] text-[12px] font-bold leading-[16.39px] tracking-[0.08em] text-[#7FA3A5]">
                    <th className="px-6 py-3.5 lg:w-[29%]">QUERY</th>
                    <th className="px-4 py-3.5 lg:w-[14%]">PROVIDER</th>
                    <th className="px-4 py-3.5 lg:w-[17%]">DATE &amp; LOCALE</th>
                    <th className="px-4 py-3.5 lg:w-[12%]">MENTIONED?</th>
                    <th className="px-4 py-3.5 lg:w-[12%]">CITED LINK?</th>
                    <th className="px-6 py-3.5 lg:w-[16%]">REFERRAL VISIT?</th>
                  </tr>
                </thead>
                <tbody className="text-[14px] leading-[19.12px]">
                  {LOG_ROWS.map((row, idx) => {
                    const isLast = idx === LOG_ROWS.length - 1;
                    return (
                      <tr
                        key={row.query}
                        className={isLast ? "" : "border-b border-[#1E4448]"}
                      >
                        <td className="px-6 py-3.5 text-white">{row.query}</td>
                        <td className="px-4 py-3.5 text-[#C9DADB]">
                          {row.provider}
                        </td>
                        <td className="px-4 py-3.5 text-[#C9DADB]">
                          {row.date}
                        </td>
                        <td className="px-4 py-3.5 text-[#C9DADB]">
                          {row.mentioned}
                        </td>
                        <td className="px-4 py-3.5 text-[#C9DADB]">
                          {row.cited}
                        </td>
                        <td className="px-6 py-3.5 text-[#C9DADB]">
                          {row.referral}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {DEFINITIONS.map((def, idx) => (
            <Reveal key={def.term} delay={120 + idx * 45}>
              <div className="flex min-h-[55px] items-center gap-2.5 rounded-[14px] border border-[#1E4448] bg-[#133236] px-4 py-3.5">
                <Image
                  src={def.icon}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <p className="text-[14px] leading-[21px] tracking-normal">
                  <strong className="font-bold text-white">{def.term}</strong>{" "}
                  <span className="text-[#C9DADB]">{def.text}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
