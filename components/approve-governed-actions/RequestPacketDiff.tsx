import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const METADATA = [
  { key: "Evidence", value: "[Source · date]" },
  { key: "Affects", value: "[Named resources]" },
  { key: "Risk tier", value: "[A2]" },
  { key: "Expires", value: "[Date and time]" },
];

const CHECKLIST = [
  "Provenance and source rights, in plain words.",
  "Affected resources and a before/after preview.",
  "Risk tier, expiry and the policy version used.",
  "An approval covers this exact intent, and can’t be changed afterwards.",
];

/** Section 06 — EVIDENCE DIFF (An approver sees exactly what will change) */
export default function RequestPacketDiff() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[609fr_543fr] lg:gap-10 xl:gap-12 min-[1400px]:gap-[88px]">
          <Reveal>
            <div
              aria-label="Illustrative request packet with change preview"
              className="rounded-[28px] border border-[#DCE8E8] bg-white p-6 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:p-[33px]"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[19px] font-bold leading-[24.23px] text-[#07282C]">
                  Request packet
                </h3>
                <span className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-[11px] text-[12px] font-bold leading-[15.3px] text-[#0A766F]">
                  Specimen
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-[92px_1fr] gap-y-[11px] text-[15px] leading-[19.12px]">
                {METADATA.map((row) => (
                  <div key={row.key} className="contents">
                    <dt className="text-[#4A5F62]">{row.key}</dt>
                    <dd className="font-semibold text-[#07282C]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 rounded-[14px] bg-[#04191C] p-[18px]">
                <p className="font-mono text-[12px] leading-[14.05px] text-white/55">
                  Preview of change
                </p>
                <div className="mt-2 rounded-[6px] bg-[#A33A42]/35 px-2.5 py-[7px] font-mono text-[14px] leading-[16.39px] text-[#FFC9CD]">
                  − [Current setting]
                </div>
                <div className="mt-2 rounded-[6px] bg-[#00C8B8]/[0.22] px-2.5 py-[7px] font-mono text-[14px] leading-[16.39px] text-[#7FF0E4]">
                  + [Proposed setting]
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex h-[34px] items-center gap-2 rounded-full bg-[#E0F4F1] px-3.5 text-[13px] font-bold leading-[16.57px] text-[#10535A]">
                  <Image
                    src="/images/approve-governed-actions/icons/packet-policy.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px]"
                  />
                  <span>Policy v[n]</span>
                </span>
                <span className="inline-flex h-[34px] items-center gap-2 rounded-full bg-[#E0F4F1] px-3.5 text-[13px] font-bold leading-[16.57px] text-[#10535A]">
                  <Image
                    src="/images/approve-governed-actions/icons/packet-rights.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px]"
                  />
                  <span>Rights checked</span>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Evidence behind a request
              </p>
              <SplitText
                as="h2"
                lines={["An approver sees exactly", "what will change"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[34px] xl:text-[40px] min-[1400px]:w-[565px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-[15px] max-w-[543px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Before anyone decides, the packet shows where the idea
                <br className="hidden min-[1400px]:inline" /> came from, what it
                touches and what would be different.
              </p>

              <ul className="mt-9 flex flex-col gap-4">
                {CHECKLIST.map((line) => (
                  <li key={line} className="flex items-start gap-3.5">
                    <Image
                      src="/images/approve-governed-actions/icons/packet-check.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="mt-0.5 size-[22px] shrink-0"
                    />
                    <span className="text-[15px] leading-6 text-[#07282C]">
                      {line}
                    </span>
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
