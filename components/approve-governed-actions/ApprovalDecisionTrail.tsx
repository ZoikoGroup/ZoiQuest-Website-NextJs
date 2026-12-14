import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PILLS = [
  "Action intent",
  "Scope",
  "Expiry",
  "Idempotency",
  "Policy revalidation",
];

const TRAIL_ROWS = [
  { actor: "Requester", status: "Submitted" },
  { actor: "Policy engine", status: "Evaluated v[n]" },
  { actor: "Reviewer", status: "Approved" },
  { actor: "Executor", status: "Rechecked" },
  { actor: "Executor", status: "Run, if enabled" },
  { actor: "Auditor", status: "Viewed redacted trail" },
];

/** Section 09 — AUTHORIZES + LEDGER (Approved is not the same as done) */
export default function ApprovalDecisionTrail() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[547fr_605fr] lg:gap-12 xl:gap-[88px]">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / What an approval authorizes
              </p>
              <SplitText
                as="h2"
                lines={["Approved is not the same", "as done"]}
                className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[34px] xl:text-[40px] min-[1400px]:w-[570px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px] min-[1400px]:w-[573px]">
                An approval is narrow. It covers one action intent, within a
                <br className="hidden min-[1400px]:inline" /> stated scope and a
                limited time, and is rechecked when used.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-3 text-[13px] font-bold leading-[16.57px] text-[#10535A]"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <p className="mt-4 max-w-[522px] text-[13px] leading-[19.5px] text-[#4A5F62]">
                The destination may still decline an action, and approval never
                means the connector is
                <br className="hidden min-[1400px]:inline" /> deployed.
              </p>

              <div className="relative mt-10 aspect-[547/260] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
                <Image
                  src="/images/approve-governed-actions/ledger-reviewing-docs.png"
                  alt="Two people reviewing documents at a table"
                  fill
                  sizes="(min-width: 1400px) 547px, (min-width: 1024px) 460px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div
              aria-label="Illustrative decision trail"
              className="rounded-[24px] border border-[#DCE8E8] bg-white p-6 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:p-[29px]"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-[19px] font-bold leading-[24.23px] text-[#07282C]">
                  Decision trail
                </h3>
                <span className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-[11px] text-[12px] font-bold leading-[15.3px] text-[#0A766F]">
                  Specimen
                </span>
              </div>

              <div className="flex flex-col">
                {TRAIL_ROWS.map((row) => (
                  <div
                    key={`${row.actor}-${row.status}`}
                    className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 border-t border-[#DCE8E8] py-[14px] sm:grid-cols-[100px_120px_1fr_auto]"
                  >
                    <span className="text-[14px] leading-[17.85px] text-[#4A5F62]">
                      [timestamp]
                    </span>
                    <span className="text-[14px] font-semibold leading-[17.85px] text-[#07282C]">
                      {row.actor}
                    </span>
                    <span className="text-[14px] leading-[17.85px] text-[#07282C]">
                      {row.status}
                    </span>
                    <span className="inline-flex h-[23px] items-center justify-self-end rounded-[6px] bg-[#F4F8F8] px-2 text-[12px] leading-[15.3px] text-[#4A5F62]">
                      [record id]
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-3.5 text-[13px] leading-[16.57px] text-[#4A5F62]">
                No real customer, queue or decision is shown. Records can’t be
                edited afterwards.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
