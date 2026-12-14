import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ExternalSdkBookIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 3.5c-1.35-.9-3.1-1.25-5.25-1.25v9.5c2.15 0 3.9.35 5.25 1.25m0-9.5c1.35-.9 3.1-1.25 5.25-1.25v9.5c-2.15 0-3.9.35-5.25 1.25m0-9.5v9.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PackageCubeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m8 2.25 5.25 3v5.5L8 13.75l-5.25-3v-5.5L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="m2.75 5.25 5.25 3 5.25-3M8 8.25v5.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoCircleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#B47A12]"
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

const SPECIMEN_ROWS = [
  { label: "Package", value: "@zoiquest/mcp-sdk" },
  { label: "Version", value: "0.1.0-preview.1" },
  { label: "Digest", value: "sha256:3f9a...c41e" },
  { label: "Runtime", value: "Node.js 20 LTS or later" },
  { label: "Maintainer", value: "ZoiQuest Developer Platform team" },
] as const;

/** Section 09 — SDKs (No ZoiQuest SDK is published yet) */
export default function McpSdks() {
  return (
    <section id="sdks" className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,550fr)_minmax(0,518fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / SDKs
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              No ZoiQuest SDK is
              <br />
              published yet
            </h2>

            <p className="mt-4 max-w-[510px] text-[14.5px] leading-[23px] text-[#51696B] sm:text-[15.5px] sm:leading-[25px]">
              A package appears here only with a verified registry, maintainer,
              pinned version, digest and supported runtime. Language tabs appear
              only for SDKs that have been documented and tested.
            </p>

            <div className="mt-6 flex w-full max-w-[510px] items-start gap-3 rounded-[14px] border border-[#E3ECEC] bg-[#F5F9F9] p-4">
              <ExternalSdkBookIcon />
              <div className="min-w-0">
                <h3 className="text-[13.5px] font-bold leading-[18px] text-[#07282C]">
                  Official MCP SDKs (external)
                </h3>
                <p className="mt-1 text-[12px] leading-[18px] text-[#51696B]">
                  The MCP project publishes its own SDKs. They&apos;re external
                  references, not ZoiQuest-branded packages, and they don&apos;t
                  guarantee compatibility.
                </p>
              </div>
            </div>

            <div className="relative mt-6 aspect-[510/250] w-full max-w-[510px] overflow-hidden rounded-[20px] bg-[#0A3D44]">
              <Image
                src="/images/mcp/17.png"
                alt="Developer reviewing SDK release matrix and responsibility chart on a laptop"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_10px_30px_rgba(7,40,44,0.05)] sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-[#FBEAD6] px-3 py-1 text-[10.5px] font-bold uppercase leading-[14px] tracking-[0.06em] text-[#9A5B13]">
                SPECIMEN ONLY
              </span>
              <span className="inline-flex items-center rounded-full bg-[#F1F5F5] px-3 py-1 text-[11px] font-semibold leading-[16px] text-[#6B8284]">
                Not released
              </span>
            </div>

            <div className="mt-5 flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EAF5F4]">
                <PackageCubeIcon />
              </span>
              <div className="min-w-0">
                <h3 className="text-[15.5px] font-bold leading-[20px] text-[#07282C]">
                  Package release card
                </h3>
                <p className="mt-0.5 text-[12px] leading-[17px] text-[#6B8284]">
                  What each verified package will show
                </p>
              </div>
            </div>

            <dl className="mt-5 divide-y divide-[#EDF3F3] border-t border-[#EDF3F3] text-[12.5px] leading-[18px]">
              {SPECIMEN_ROWS.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <dt className="text-[#7D9294]">{label}</dt>
                  <dd className="text-right font-bold text-[#07282C]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-center gap-2 rounded-[10px] bg-[#FFF8E6] px-3.5 py-2.5 text-[11.5px] leading-[17px] text-[#8F6500]">
              <InfoCircleIcon />
              <span>
                There&apos;s no copy button, because this isn&apos;t an
                installable command.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
