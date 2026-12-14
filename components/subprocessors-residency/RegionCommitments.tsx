import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function InfoCircleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 7.25v3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="8" cy="5.25" r="0.75" fill="currentColor" />
    </svg>
  );
}

/** Section 07 — REGION COMMITMENTS (Your signed terms come first) */
export default function RegionCommitments() {
  return (
    <section
      id="region-commitments"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,580fr)_minmax(0,518fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Region commitments
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Your signed terms come first
            </h2>

            <p className="mt-4 max-w-[520px] text-[14.5px] leading-[23px] text-[#51696B] sm:text-[15.5px] sm:leading-[25px]">
              Any region choice depends on the service you&apos;ve contracted
              and on what&apos;s technically supported. A dropdown can&apos;t
              create a capability that doesn&apos;t exist, so none is shown
              until one does.
            </p>

            <div className="mt-7 w-full max-w-[520px] rounded-[16px] border border-[#E3ECEC] bg-[#F5F9F9] p-5">
              <label
                htmlFor="data-region-status"
                className="block text-[13.5px] font-bold leading-[18px] text-[#07282C]"
              >
                Data region
              </label>

              <div
                id="data-region-status"
                aria-disabled="true"
                className="mt-2.5 flex h-[44px] w-full items-center rounded-[10px] border border-[#DCE6E6] bg-[#EDF3F3] px-3.5 text-[13px] text-[#7D9294]"
              >
                No region options available yet
              </div>

              <div className="mt-3 flex items-start gap-2 text-[12px] leading-[17px] text-[#51696B]">
                <InfoCircleIcon />
                <p>
                  Region selection appears only when backend configuration, your
                  entitlement and your agreement all match.
                </p>
              </div>
            </div>

            <p className="mt-5 text-[12px] leading-[18px] text-[#6B8284]">
              This overview doesn&apos;t replace the terms that govern a
              particular customer or service.
            </p>
          </div>

          <div className="relative aspect-[470/520] w-full overflow-hidden rounded-[22px] bg-[#0A3D44]">
            <Image
              src="/images/sub/17.png"
              alt="Team reviewing global infrastructure and data region maps"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
