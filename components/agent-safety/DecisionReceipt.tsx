import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { ArrowRightIcon, XIcon } from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const ROWS: [string, string][] = [
  ["Requested action", "Send report to external address"],
  ["Reason (redacted)", "Recipient outside allowed scope"],
  ["Policy version", "36.2.56"],
  ["Reference", "corr-0000-example"],
  ["Time", "2026-01-01T00:00:00Z"],
];

/** Section 07 — Decision receipt (Every decision leaves a record) */
export default function DecisionReceipt() {
  return (
    <section className="w-full bg-white pb-20 lg:pb-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 rounded-[28px] bg-[#F4F8F8] px-6 py-12 sm:px-10 lg:rounded-[40px] lg:px-14 lg:py-20 xl:grid-cols-[auto_minmax(0,564px)] xl:justify-between xl:gap-12">
          <Reveal>
            <Eyebrow>Decision receipt</Eyebrow>
            <SplitText
              as="h2"
              lines={["Every decision leaves a", "record"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 max-w-[500px] min-[1400px]:max-w-none ${BODY}`}>
              <Lines
                lines={[
                  "A receipt captures the outcome, a redacted reason, the policy",
                  "version and a reference that links related events. It never",
                  "exposes raw prompts or hidden reasoning.",
                ]}
              />
            </p>
            <Link
              href="/audit-and-decision"
              className="mt-8 inline-flex h-[50px] items-center gap-2 rounded-full border border-[#C9DADB] bg-white px-6 text-[16px] font-bold text-[#0C2E30] transition-colors hover:border-[#00C8B8]"
            >
              Audit &amp; decision trail
              <ArrowRightIcon className="size-4" />
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <figure className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.10)] sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[12px] font-bold tracking-[0.12em] text-[#51696B]">
                  RECEIPT · SYNTHETIC SPECIMEN
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE7DC] px-3 py-1 text-[13px] font-semibold text-[#A3361B]">
                  <XIcon className="size-3.5" />
                  Denied
                </span>
              </div>
              <dl className="mt-4">
                {ROWS.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-[#E3ECEC] py-3"
                  >
                    <dt className="text-[14.5px] text-[#51696B]">{k}</dt>
                    <dd className="text-right text-[14.5px] font-bold text-[#0C2E30]">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
              <figcaption className="mt-3 text-[12.5px] text-[#51696B]">
                An artificial example. It&apos;s not a real audit trace.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
