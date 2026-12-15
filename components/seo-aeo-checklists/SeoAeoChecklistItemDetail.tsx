"use client";

import { useState } from "react";
import { CONTAINER } from "@/components/rank-tracking/ui";

type ItemResultOption =
  | "not-assessed"
  | "pass"
  | "fail"
  | "blocked"
  | "not-applicable";

function FixedIdBadgeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 1.5v1.75M8 12.75v1.75M1.5 8h1.75M12.75 8h1.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GuidanceDocIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4.25 2.5h5.25l2.25 2.25v8.75a1 1 0 0 1-1 1h-6.5a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 2.5v2.25h2.25M5.75 7.5h4.5M5.75 10.25h3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ReReviewCalendarIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.5"
        y="3.5"
        width="11"
        height="10"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.5 6.75h11M5.5 2v2.5M10.5 2v2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GoalTargetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="0.85" fill="currentColor" />
    </svg>
  );
}

function HowToCheckMagnifierIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="7.25"
        cy="7.25"
        r="4.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m10.5 10.5 3 3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EvidencePaperclipIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M10.5 4.75 5.65 9.6a1.5 1.5 0 0 0 2.12 2.12l5.2-5.2a2.75 2.75 0 0 0-3.89-3.89L3.9 7.81a4 4 0 0 0 5.66 5.66l4.19-4.19"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LimitInfoIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#B45309]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 7.25v3.25M8 5.25h.01"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ITEM_GUARANTEES = [
  {
    label: "A fixed ID and version for every item",
    Icon: FixedIdBadgeIcon,
  },
  {
    label: "Linked to the official guidance it\u2019s based on",
    Icon: GuidanceDocIcon,
  },
  {
    label: "Re-reviewed when that guidance changes",
    Icon: ReReviewCalendarIcon,
  },
] as const;

const RESULT_OPTIONS: readonly { value: ItemResultOption; label: string }[] = [
  { value: "not-assessed", label: "Not assessed" },
  { value: "pass", label: "Pass" },
  { value: "fail", label: "Fail" },
  { value: "blocked", label: "Blocked" },
  { value: "not-applicable", label: "Not applicable" },
] as const;

/** Section 07 — INSIDE A CHECKLIST ITEM (Open any item for the full method) */
export default function SeoAeoChecklistItemDetail() {
  const [selectedResult, setSelectedResult] =
    useState<ItemResultOption>("not-assessed");

  return (
    <section
      id="inside-a-checklist-item"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,415fr)_minmax(0,685fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Inside a checklist item
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Open any item for the
              <br />
              full method
            </h2>

            <p className="mt-3.5 max-w-[390px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              The goal, how to check it, what to keep as proof, who usually owns
              it and the limit you should know about.
            </p>

            <ul className="mt-7 space-y-3.5">
              {ITEM_GUARANTEES.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon />
                  <span className="text-[12.5px] font-medium leading-[18px] text-[#4A6366]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] border border-[#E3ECEC] bg-white p-6 shadow-[0_14px_38px_rgba(7,40,44,0.06)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] font-semibold uppercase leading-[14px] tracking-[0.08em] text-[#7A9193]">
                SEO02 · Technical SEO · v1.0
              </p>

              <span className="inline-flex items-center rounded-full bg-[#F1F6F6] px-2.5 py-1 text-[10.5px] font-semibold leading-[14px] text-[#51696B]">
                Owner: SEO engineer
              </span>
            </div>

            <h3 className="mt-3 text-[24px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#07282C] sm:text-[26px]">
              Index eligibility
            </h3>

            <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#E8F6F4] p-3.5">
              <GoalTargetIcon />
              <p className="text-[11.5px] leading-[17px] text-[#07282C]">
                <span className="font-bold text-[#0E7A72]">Goal:</span> check
                &ldquo;noindex&rdquo; rules and the canonical URL separately, so
                you know the page is allowed into the index.
              </p>
            </div>

            <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="rounded-[12px] border border-[#E7EFEF] bg-white p-4">
                <div className="flex items-center gap-2">
                  <HowToCheckMagnifierIcon />
                  <h4 className="text-[12px] font-bold leading-[16px] text-[#07282C]">
                    How to check
                  </h4>
                </div>
                <p className="mt-2 text-[11.5px] leading-[17px] text-[#51696B]">
                  Look at the robots meta tag, the X-Robots-Tag header and the
                  canonical link, in both the source and the rendered page.
                </p>
              </div>

              <div className="rounded-[12px] border border-[#E7EFEF] bg-white p-4">
                <div className="flex items-center gap-2">
                  <EvidencePaperclipIcon />
                  <h4 className="text-[12px] font-bold leading-[16px] text-[#07282C]">
                    Evidence to keep
                  </h4>
                </div>
                <p className="mt-2 text-[11.5px] leading-[17px] text-[#51696B]">
                  A saved snapshot of the directives and the canonical value,
                  with the date you checked.
                </p>
              </div>
            </div>

            <div className="mt-3.5 flex items-center gap-2 rounded-[10px] border border-[#F3DFAD] bg-[#FDF7E7] px-3.5 py-2.5">
              <LimitInfoIcon />
              <p className="text-[11px] leading-[16px] text-[#92400E]">
                <span className="font-bold">Limit:</span> being crawlable
                doesn&apos;t mean being indexed.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[11px] font-bold leading-[14px] text-[#07282C]">
                Your
                <br className="hidden sm:inline" /> result
              </span>

              <div
                role="radiogroup"
                aria-label="Checklist item result"
                className="flex flex-wrap items-center gap-2"
              >
                {RESULT_OPTIONS.map(({ value, label }) => {
                  const isSelected = selectedResult === value;

                  return (
                    <button
                      key={value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedResult(value)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold leading-[14px] transition-colors ${
                        isSelected
                          ? "border-[#0E7A72] bg-[#E8F6F4] text-[#07282C]"
                          : "border-[#E3ECEC] bg-white text-[#6B8284] hover:border-[#C5D8DA] hover:text-[#07282C]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex size-3 items-center justify-center rounded-full border ${
                          isSelected ? "border-[#0E7A72]" : "border-[#9CB0B2]"
                        }`}
                      >
                        {isSelected && (
                          <span className="size-1.5 rounded-full bg-[#0E7A72]" />
                        )}
                      </span>
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-3.5 text-[10.5px] leading-[15px] text-[#8FA9AC]">
              Preview only. Saving results needs a private workspace, which
              isn&apos;t available yet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
