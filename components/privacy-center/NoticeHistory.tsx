import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const HISTORY_ROWS = [
  {
    version: "1.0",
    notice: "Privacy notice",
    date: "[DATE]",
    summary: "First published version",
    status: "In review",
    tone: "review" as const,
  },
  {
    version: "1.0",
    notice: "Cookie notice",
    date: "[DATE]",
    summary: "First published version",
    status: "In review",
    tone: "review" as const,
  },
  {
    version: "0.9",
    notice: "Rights guide",
    date: "[DATE]",
    summary: "Draft: regional rights mapping under way",
    status: "Drafting",
    tone: "draft" as const,
  },
];

/** Section 10 — Notice history (What changed, and when) */
export default function NoticeHistory() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Notice history
              </p>

              <SplitText
                as="h2"
                text="What changed, and when"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[38px] xl:leading-[44px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                Substantive changes are logged with effective dates. Earlier
                versions
              </span>
              <br className="hidden lg:inline" /> stay archived so you can see
              what applied before.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-x-auto rounded-[20px] border border-[#E3ECEC] bg-white lg:mt-[64px]">
            <table className="w-full min-w-[760px] border-collapse text-left lg:min-w-0">
              <thead>
                <tr className="bg-[#F4F8F8] text-[13.5px] font-bold leading-[20px] text-[#51696B] min-[1400px]:text-[14px] min-[1400px]:leading-[21.7px]">
                  <th className="border-b border-[#E3ECEC] px-[22px] py-[18px] xl:w-[150px] min-[1400px]:w-[173px]">
                    Version
                  </th>
                  <th className="border-b border-[#E3ECEC] px-[22px] py-[18px] xl:w-[230px] min-[1400px]:w-[272px]">
                    Notice
                  </th>
                  <th className="border-b border-[#E3ECEC] px-[22px] py-[18px] xl:w-[190px] min-[1400px]:w-[223px]">
                    Effective date
                  </th>
                  <th className="border-b border-[#E3ECEC] px-[22px] py-[18px] xl:w-[340px] min-[1400px]:w-[396px]">
                    Summary of change
                  </th>
                  <th className="border-b border-[#E3ECEC] px-[22px] py-[18px] xl:w-[160px] min-[1400px]:w-[173px]">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="text-[14px] leading-[22px] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px]">
                {HISTORY_ROWS.map((row, idx) => {
                  const isLast = idx === HISTORY_ROWS.length - 1;
                  const border = isLast ? "" : "border-b border-[#E3ECEC]";
                  return (
                    <tr key={row.notice} className={border}>
                      <td className="px-[22px] py-[18px] font-bold text-[#0C2E30]">
                        {row.version}
                      </td>
                      <td className="px-[22px] py-[18px] text-[#0C2E30]">
                        {row.notice}
                      </td>
                      <td className="px-[22px] py-[18px] text-[#51696B]">
                        {row.date}
                      </td>
                      <td className="px-[22px] py-[18px] text-[#51696B]">
                        {row.summary}
                      </td>
                      <td className="px-[22px] py-[17px]">
                        <span
                          className={`inline-flex h-[27px] items-center rounded-full px-2.5 text-[12px] font-bold leading-[18.6px] ${
                            row.tone === "review"
                              ? "bg-[#FFF4D6] text-[#7A5A00]"
                              : "bg-[#F4F8F8] text-[#51696B]"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
