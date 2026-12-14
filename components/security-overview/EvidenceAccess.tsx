import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

const ICON = "/images/security-overview/icons/";

export default function EvidenceAccess() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="relative mx-auto max-w-[1416px] overflow-hidden rounded-[36px] bg-[#07353C] px-6 py-16 text-white sm:px-12 lg:rounded-[48px] lg:px-[100px] lg:py-[114px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "rgba(7, 40, 44, 0.86)",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Evidence access
              </p>
            </Reveal>

            <SplitText
              as="h2"
              text="Need formal security documentation?"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />

            <Reveal delay={0.08}>
              <p className="mt-4 text-[17px] leading-[28px] text-[#C9DADB]">
                Eligible reviewers will be able to request restricted materials
                through an approved process with entitlement checks. Until that
                process is live, we show no form, email address or portal.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#data-methodology"
                  className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                >
                  <span>Read data methodology</span>
                  <Image
                    src={`${ICON}arrow-dark.svg`}
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                  />
                </Link>
                <Link
                  href="/#book-demo"
                  className="inline-flex h-[54px] items-center rounded-full border border-white/35 bg-white/6 px-[27px] text-[16px] font-bold text-white transition-colors hover:bg-white/14"
                >
                  Book a demo
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-6">
            <div className="rounded-[20px] border border-white/18 bg-white/6 p-[29px]">
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#00C8B8]/16">
                  <Image
                    src={`${ICON}access-lock.svg`}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                  />
                </div>
                <h3 className="text-[19px] font-bold text-white">
                  Request route: not yet available
                </h3>
              </div>

              <p className="mt-4 text-[15px] leading-[1.6] text-[#C9DADB]">
                Before this opens, it needs an approved owner, a privacy notice,
                abuse controls and server-side entitlement checks.
              </p>

              <div className="my-4 h-px w-full bg-white/14" />

              <div className="flex items-start gap-2.5">
                <Image
                  src={`${ICON}access-note.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-0.5 size-[18px] shrink-0"
                />
                <p className="text-[14px] leading-[1.55] text-[#C9DADB]">
                  ZoiQuest and ZoikoVertex are separate products. Any transfer,
                  sign-in or execution grant needs its own authorization.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
