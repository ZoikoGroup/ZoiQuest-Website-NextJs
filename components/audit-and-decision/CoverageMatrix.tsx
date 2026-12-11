import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const COVERAGE_ROWS = [
  {
    source: "Policy decisions",
    captured: "Decision, rule version, reason category",
    status: "Proposed",
    tone: "proposed" as const,
    icon: "/images/audit-and-decision/icons/cov-1.svg",
  },
  {
    source: "Agent tool calls",
    captured: "Attempt and outcome status, with references",
    status: "Proposed",
    tone: "proposed" as const,
    icon: "/images/audit-and-decision/icons/cov-2.svg",
  },
  {
    source: "Admin & role changes",
    captured: "Who changed which permission, and when",
    status: "Unknown",
    tone: "neutral" as const,
    icon: "/images/audit-and-decision/icons/cov-3.svg",
  },
  {
    source: "Exports & downloads",
    captured: "Request, scope, expiry and download event",
    status: "Unknown",
    tone: "neutral" as const,
    icon: "/images/audit-and-decision/icons/cov-4.svg",
  },
  {
    source: "Webhook deliveries",
    captured: "Delivery attempt and response class",
    status: "Not instrumented",
    tone: "neutral" as const,
    icon: "/images/audit-and-decision/icons/cov-5.svg",
  },
  {
    source: "Viewer access",
    captured: "Who viewed, revealed or exported a record",
    status: "Proposed",
    tone: "proposed" as const,
    icon: "/images/audit-and-decision/icons/cov-6.svg",
  },
];

/** Section 07 — Coverage disclosure (Which sources would be recorded, and which wouldn't) */
export default function CoverageMatrix() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_460px] lg:gap-10 min-[1400px]:grid-cols-[638px_538px] min-[1400px]:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Coverage disclosure
              </p>

              <SplitText
                as="h2"
                lines={[
                  "Which sources would be",
                  "recorded, and which",
                  "wouldn't",
                ]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[14px] leading-[24px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  Records only cover the sources that are instrumented.
                  Uninstrumented or
                </span>
                <br className="hidden xl:inline" /> delayed sources are listed as
                unknown, never shown as zero.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="relative aspect-[538/336] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/audit-and-decision/coverage-audit.png"
                alt="Coverage matrix source systems"
                fill
                sizes="(min-width: 1400px) 538px, (min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-12 overflow-x-auto rounded-[20px] border border-[#E3ECEC] bg-white lg:mt-[64px]">
            <table className="w-full min-w-[720px] border-collapse text-left lg:min-w-0">
              <thead>
                <tr className="bg-[#07282C] text-[14px] font-bold leading-[21.7px] text-white">
                  <th className="px-[22px] py-[18px] lg:w-[28%]">
                    Source family
                  </th>
                  <th className="px-[22px] py-[18px] lg:w-[40%]">
                    What would be captured
                  </th>
                  <th className="px-[22px] py-[18px] lg:w-[32%]">
                    Coverage status
                  </th>
                </tr>
              </thead>

              <tbody className="text-[14px] leading-[22px] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px]">
                {COVERAGE_ROWS.map((row, idx) => {
                  const isLast = idx === COVERAGE_ROWS.length - 1;
                  const border = isLast ? "" : "border-b border-[#E3ECEC]";
                  return (
                    <tr key={row.source} className={border}>
                      <td className="px-[22px] py-[17px] font-bold text-[#0C2E30]">
                        <div className="flex items-center gap-2.5">
                          <Image
                            src={row.icon}
                            alt=""
                            width={18}
                            height={18}
                            unoptimized
                            className="size-[18px] shrink-0"
                          />
                          <span>{row.source}</span>
                        </div>
                      </td>
                      <td className="px-[22px] py-[17px] text-[#51696B]">
                        {row.captured}
                      </td>
                      <td className="px-[22px] py-[15px]">
                        <span
                          className={`inline-flex h-[27px] items-center rounded-full px-2.5 text-[13px] font-bold leading-[20.15px] ${
                            row.tone === "proposed"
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
