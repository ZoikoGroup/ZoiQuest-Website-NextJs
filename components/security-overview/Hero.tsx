import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/security-overview/icons/";

const SPECIMEN_FIELDS = [
  { label: "Scope", value: "ZoiQuest only" },
  { label: "Environment", value: "To be confirmed" },
  { label: "Reviewed as of", value: "[REVIEW DATE]" },
  { label: "Attestation", value: "None provided" },
] as const;

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#EAF4F3] lg:rounded-b-[80px]">
      <div className={`relative z-10 ${CONTAINER} py-16 sm:py-20 lg:py-[100px]`}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_518px] xl:gap-[76px]">
          <div className="flex min-w-0 flex-col items-start gap-[19px]">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#00C8B8]">
              Security &amp; privacy
            </p>

            <h1
              className="animate-zq-fade-up text-[38px] font-extrabold leading-[1.04] tracking-[-0.025em] text-[#0A3A40] sm:text-6xl lg:text-[72px] lg:leading-[73.44px]"
              style={{ animationDelay: "120ms" }}
            >
              Security overview.{" "}
              <span className="text-[#00C8B8]">Evidence before claims.</span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[585px] text-lg leading-7 text-[#073D48] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "220ms" }}
            >
              How to evaluate ZoiQuest security controls: identity and access,
              data protection, monitoring, secure development, resilience and
              governance. Here we explain what each control family means, and
              what evidence should exist before a claim is made.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="#families"
                className="inline-flex h-[55.59px] items-center gap-[9px] rounded-full bg-[#00C8B8] px-6 text-base font-semibold leading-[25.6px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore control families</span>
                <Image
                  src={`${ICON}arrow-dark.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#maturity"
                className="inline-flex h-[55.59px] items-center rounded-full border border-[#07282C] bg-white/12 px-6 text-base font-semibold leading-[25.6px] text-[#0A3A40] backdrop-blur-[4px] transition-colors hover:bg-white/40"
              >
                <span>How we label evidence</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up w-full max-w-[518px] rounded-[20px] bg-white p-7 shadow-[0_30px_80px_0_rgba(0,0,0,0.35)]"
            style={{ animationDelay: "180ms" }}
          >
            <div className="flex flex-col gap-[18px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#51696B]">
                  Control disclosure · specimen
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4D6] px-2.5 py-1.5 text-[12px] font-bold text-[#7A5A00]">
                  <Image
                    src={`${ICON}status-proposed.svg`}
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                  />
                  <span>Proposed</span>
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                  <Image
                    src={`${ICON}card-access-management.svg`}
                    alt=""
                    width={24}
                    height={24}
                    unoptimized
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="text-[19px] font-bold leading-snug text-[#0C2E30]">
                    Access management
                  </h2>
                  <p className="text-[15px] text-[#51696B]">
                    Identity · authorization · sessions
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SPECIMEN_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-col gap-1 rounded-[12px] bg-[#F4F8F8] p-3.5"
                  >
                    <span className="text-[12px] font-semibold text-[#51696B]">
                      {field.label}
                    </span>
                    <span className="text-[15px] font-bold text-[#0C2E30]">
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 rounded-[12px] bg-[#E2F7F4] p-3.5">
                <Image
                  src={`${ICON}callout-info.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-0.5 size-[18px] shrink-0"
                />
                <p className="text-[14px] leading-[1.5] text-[#0C2E30]">
                  Exceptions are listed beside every claim. We don&apos;t use a
                  security score.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
