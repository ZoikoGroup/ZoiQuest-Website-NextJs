"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SPECIMEN_FIELDS = [
  { term: "Actor", value: "user-•••• (pseudonym)" },
  { term: "Object class", value: "Report" },
  { term: "Rule version", value: "policy vX" },
  { term: "Reason category", value: "Recipient out of scope" },
  { term: "Effect", value: "No execution observed" },
  { term: "Verification", value: "Pending" },
];

const RAW_JSON = `{
  "receipt_id": "rcpt_example_0001",
  "actor": "user_pseudonym_x",
  "object_class": "report",
  "policy_version": "vX",
  "decision": "deny",
  "reason_category": "recipient_out_of_scope",
  "occurred_at": "2026-01-01T00:00:00Z",
  "observed_at": "2026-01-01T00:00:02Z",
  "effect_status": "not_attempted",
  "verification": "pending",
  "synthetic": true
}`;

/** Section 06 — Receipt anatomy (What a decision receipt looks like) */
export default function SpecimenReceipt() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(RAW_JSON);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <section
      id="record-anatomy"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="max-w-[920px]">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Receipt anatomy
            </p>

            <SplitText
              as="h2"
              text="What a decision receipt looks like"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 text-[14.5px] leading-[24px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16.5px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                A synthetic example, shown as a card and as raw data. Every ID
                is fake, and nothing here comes from a
              </span>
              <br className="hidden lg:inline" /> real customer.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-[64px] lg:grid-cols-2">
          <Reveal delay={60}>
            <div className="flex h-full flex-col rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-7 items-center rounded-full bg-[#FCEDE4] px-2.5 text-[12px] font-bold leading-[16.39px] tracking-[0.08em] text-[#8A3A12]">
                  SYNTHETIC SPECIMEN
                </span>

                <span className="inline-flex items-center gap-1.5 text-[13px] font-bold leading-[17.76px] text-[#8A3A12]">
                  <Image
                    src="/images/audit-and-decision/icons/deny-icon.svg"
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                    className="size-3.5"
                  />
                  <span>Deny</span>
                </span>
              </div>

              <h3 className="mt-3.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                Export request evaluated by policy
              </h3>

              <dl className="mt-4 flex flex-col">
                {SPECIMEN_FIELDS.map((field) => (
                  <div
                    key={field.term}
                    className="flex items-center justify-between gap-4 border-t border-[#E3ECEC] py-[11px] text-[14px] leading-[20.49px] min-[1400px]:text-[15px]"
                  >
                    <dt className="text-[#51696B]">{field.term}</dt>
                    <dd className="text-right font-bold text-[#0C2E30]">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col rounded-[22px] bg-[#07282C] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.12em] text-[#7FA3A5]">
                  RAW DATA · SYNTHETIC
                </p>

                <button
                  type="button"
                  onClick={handleCopy}
                  title={copied ? "Copied" : "Copy synthetic specimen JSON"}
                  aria-label="Copy synthetic specimen JSON"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded p-1 text-[#7FA3A5] transition-colors hover:text-white"
                >
                  {copied && (
                    <span className="text-[11px] font-semibold text-[#00C8B8]">
                      Copied
                    </span>
                  )}
                  <Image
                    src="/images/audit-and-decision/icons/raw-icon.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px]"
                  />
                </button>
              </div>

              <pre className="mt-4 overflow-x-auto font-mono text-[13px] leading-[22px] text-[#C9DADB] min-[1400px]:text-[14px] min-[1400px]:leading-[23.8px]">
                <code>{RAW_JSON}</code>
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
