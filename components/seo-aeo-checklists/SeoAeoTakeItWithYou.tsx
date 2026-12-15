"use client";

import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function PrintableWorksheetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4.5 5.25V2.5h7v2.75M4.5 11.5H3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="4.5"
        y="9.25"
        width="7"
        height="4.25"
        rx="0.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

function PrintButtonIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-white"
    >
      <path
        d="M4.75 5.25V2.75h6.5v2.5M4.75 11.25h-1a1 1 0 0 1-1-1v-2.5a1 1 0 0 1 1-1h9.5a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1h-1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="4.75"
        y="9.25"
        width="6.5"
        height="4"
        rx="0.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

function PrivateWorkspaceFolderIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#6D8A8D]"
    >
      <path
        d="M2.5 4.25A1.25 1.25 0 0 1 3.75 3h2.6l1.1 1.5h4.8a1.25 1.25 0 0 1 1.25 1.25v6a1.25 1.25 0 0 1-1.25 1.25h-9.5A1.25 1.25 0 0 1 2.5 11.75v-7.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M8 7.25v3M6.5 8.75h3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Section 12 — TAKE IT WITH YOU (Print it today. Save progress later.) */
export default function SeoAeoTakeItWithYou() {
  return (
    <section
      id="take-it-with-you"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Take it with you
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Print it today. Save progress later.
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-[22px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)]">
            <div className="relative aspect-[20/9] w-full overflow-hidden bg-[#E7EFEF]">
              <Image
                src="/images/seo/14.png"
                alt="Person working on a laptop at a wooden desk in a sunlit room with a printable checklist"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <PrintableWorksheetIcon />
                    <h3 className="text-[15.5px] font-bold leading-[20px] text-[#07282C]">
                      Printable worksheet
                    </h3>
                  </div>

                  <span className="inline-flex items-center rounded-full border border-[#B8E6E1] bg-[#E8F8F6] px-2.5 py-0.5 text-[10px] font-semibold leading-[14px] text-[#0E7A72]">
                    Available
                  </span>
                </div>

                <p className="mt-2.5 max-w-[490px] text-[12px] leading-[18px] text-[#51696B]">
                  Every item with a blank result box and space for notes. Works
                  without an account, and without JavaScript.
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex h-[38px] items-center justify-center gap-2 rounded-full bg-[#093A40] px-4 text-[12px] font-bold leading-[16px] text-white transition-colors hover:bg-[#0D4D55]"
                >
                  <PrintButtonIcon />
                  <span>Print the checklists</span>
                </button>
              </div>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-[22px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)]">
            <div className="relative aspect-[20/9] w-full overflow-hidden bg-[#E7EFEF]">
              <Image
                src="/images/seo/15.png"
                alt="Team member with a laptop in a bright workspace representing shared team checklist records"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <PrivateWorkspaceFolderIcon />
                    <h3 className="text-[15.5px] font-bold leading-[20px] text-[#07282C]">
                      Private workspace
                    </h3>
                  </div>

                  <span className="inline-flex items-center rounded-full border border-[#DCE8EA] bg-[#F1F6F6] px-2.5 py-0.5 text-[10px] font-semibold leading-[14px] text-[#6B8284]">
                    Not yet available
                  </span>
                </div>

                <p className="mt-2.5 max-w-[500px] text-[12px] leading-[18px] text-[#51696B]">
                  Saving results, sharing with your team and exporting an audit
                  trail need secure, per-team storage. We&apos;ll add them only
                  once that exists.
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex h-[38px] cursor-not-allowed items-center justify-center rounded-full bg-[#EEF3F4] px-4 text-[12px] font-semibold leading-[16px] text-[#8FA9AC]"
                >
                  <span>Save progress (not available)</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
