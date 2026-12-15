import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROWS = [
  {
    url: "example.com/guides/a",
    http: "200",
    robots: "Allowed",
    meta: "index",
    canonical: "Self",
    sitemap: "Yes",
    result: "Investigate",
    investigate: true,
  },
  {
    url: "example.com/guides/b",
    http: "200",
    robots: "Allowed",
    meta: "noindex",
    canonical: "Self",
    sitemap: "Yes",
    result: "Investigate",
    investigate: true,
  },
  {
    url: "example.com/old-page",
    http: "301",
    robots: "Allowed",
    meta: "\u2014",
    canonical: "\u2192 /guides/a",
    sitemap: "No",
    result: "Not evaluated",
    investigate: false,
  },
  {
    url: "example.com/private",
    http: "\u2014",
    robots: "Blocked",
    meta: "\u2014",
    canonical: "\u2014",
    sitemap: "No",
    result: "Not evaluated",
    investigate: false,
  },
];

/** Section 06 — Worksheet preview (See the fields before you commit) */
export default function WorksheetPreview() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Worksheet preview
              </p>

              <SplitText
                as="h2"
                lines={["See the fields before you", "commit"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#B7CCCD] xl:text-[16px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
              <span className="xl:whitespace-nowrap">
                SEO03, the indexability investigation. A blocked page is marked
                &ldquo;Not
              </span>
              <br className="hidden xl:inline" /> evaluated&rdquo;, never an
              automatic pass.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 overflow-hidden rounded-[22px] border border-[#1E4448] bg-[#133236] lg:mt-[64px]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E4448] px-6 py-[18px]">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/tools-templates/icons/preview-table.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <p className="text-[13px] font-bold leading-[17.76px] text-white">
                  SEO03 &middot; Indexability investigation
                </p>
              </div>

              <span className="inline-flex h-[26px] items-center rounded-full bg-[#FCD9C4]/[0.12] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#FCD9C4]">
                SPECIMEN &middot; synthetic rows
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left lg:min-w-0">
                <thead>
                  <tr className="border-b border-[#1E4448] text-[12px] font-bold leading-[16.39px] tracking-[0.08em] text-[#7FA3A5]">
                    <th className="px-6 py-3.5 lg:w-[25%]">URL</th>
                    <th className="px-4 py-3.5 lg:w-[7%]">HTTP</th>
                    <th className="px-4 py-3.5 lg:w-[14%]">ROBOTS.TXT</th>
                    <th className="px-4 py-3.5 lg:w-[14%]">META ROBOTS</th>
                    <th className="px-4 py-3.5 lg:w-[16%]">CANONICAL</th>
                    <th className="px-4 py-3.5 lg:w-[10%]">IN SITEMAP</th>
                    <th className="px-6 py-3.5 lg:w-[14%]">RESULT</th>
                  </tr>
                </thead>
                <tbody className="text-[14px] leading-[19.12px]">
                  {ROWS.map((row, idx) => {
                    const isLast = idx === ROWS.length - 1;
                    return (
                      <tr
                        key={row.url}
                        className={isLast ? "" : "border-b border-[#1E4448]"}
                      >
                        <td className="px-6 py-4 [font-family:var(--font-inter-tpl),Inter,sans-serif] text-[13px] leading-[15.73px] text-white">
                          {row.url}
                        </td>
                        <td className="px-4 py-4 text-[#C9DADB]">{row.http}</td>
                        <td className="px-4 py-4 text-[#C9DADB]">
                          {row.robots}
                        </td>
                        <td className="px-4 py-4 text-[#C9DADB]">{row.meta}</td>
                        <td className="px-4 py-4 text-[#C9DADB]">
                          {row.canonical}
                        </td>
                        <td className="px-4 py-4 text-[#C9DADB]">
                          {row.sitemap}
                        </td>
                        <td className="px-6 py-3.5">
                          <span
                            className={`inline-flex h-[26px] items-center rounded-full px-2.5 text-[12px] font-bold leading-[16.39px] ${
                              row.investigate
                                ? "bg-[#FFF4D6] text-[#7A5A00]"
                                : "bg-[#EEF3F3] text-[#51696B]"
                            }`}
                          >
                            {row.result}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-12 flex items-center gap-2.5 lg:mt-[64px]">
            <Image
              src="/images/tools-templates/icons/info-teal.svg"
              alt=""
              width={16}
              height={16}
              unoptimized
              className="size-4 shrink-0"
            />
            <p className="text-[14px] leading-[19.12px] text-[#B7CCCD]">
              Being in the sitemap or crawlable doesn&apos;t mean a page is
              indexed. Record what you actually observed, and when.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
