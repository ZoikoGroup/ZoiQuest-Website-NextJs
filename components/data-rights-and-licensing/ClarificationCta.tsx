import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 13 — Questions about a use (Need clarification before you use something?) */
export default function ClarificationCta() {
  return (
    <section className="w-full bg-white px-3.5 py-0">
      <div className="relative mx-auto max-w-[1411px] overflow-hidden rounded-[32px] bg-[#07353C] lg:min-h-[521px] lg:rounded-[48px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0A3D44]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#07282C]/[0.87]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-12 px-6 py-16 sm:px-12 lg:grid-cols-[minmax(0,1fr)_480px] lg:gap-8 lg:px-[88px] lg:py-[96px] min-[1400px]:grid-cols-[644px_504px] min-[1400px]:justify-between min-[1400px]:px-[100px] min-[1400px]:py-[114px]">
          <Reveal>
            <div className="flex flex-col items-start">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Questions about a use
              </p>

              <SplitText
                as="h2"
                lines={["Need clarification before you", "use something?"]}
                className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[12.5px] leading-[22px] tracking-[-0.015em] text-[#C9DADB] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
                <span className="lg:whitespace-nowrap">
                  A signed-in rights review will appear here once it&apos;s
                  built and approved. Until then,
                </span>
                <br className="hidden lg:inline" /> read the approved terms.
                Personal-data requests go through the Privacy Center.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="#rights-categories"
                  className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                >
                  <span>Read the terms</span>
                  <Image
                    src="/images/data-rights-and-licensing/icons/arrow-dark.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px]"
                  />
                </Link>

                <Link
                  href="/privacy-center"
                  className="inline-flex h-[54px] items-center rounded-full border border-white/35 bg-white/[0.06] px-[27px] text-[16px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15"
                >
                  <span>Privacy Center</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3.5 rounded-[16px] border border-dashed border-white/30 bg-white/[0.06] p-[21px]">
                <Image
                  src="/images/data-rights-and-licensing/icons/cta-status.svg"
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="mt-0.5 size-5 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[15.5px] font-bold leading-[21.86px] text-white min-[1400px]:text-[16px]">
                    Rights review: not yet available
                  </p>
                  <p className="mt-1 text-[12.5px] leading-[21px] tracking-[-0.015em] text-[#C9DADB] min-[1400px]:text-[13.5px] min-[1400px]:tracking-[-0.01em] lg:whitespace-nowrap">
                    Needs a signed-in, tenant-checked workflow before it opens.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-[16px] border border-white/[0.18] bg-white/[0.06] p-[21px]">
                <Image
                  src="/images/data-rights-and-licensing/icons/cta-privacy.svg"
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="mt-0.5 size-5 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[15.5px] font-bold leading-[21.86px] text-white min-[1400px]:text-[16px]">
                    Privacy ≠ licensing
                  </p>
                  <p className="mt-1 text-[11px] leading-[18.5px] tracking-[-0.015em] text-[#C9DADB] min-[1400px]:text-[12.5px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
                    <span className="lg:whitespace-nowrap">
                      A privacy request doesn&apos;t authorize data use, and a
                      licence doesn&apos;t
                    </span>
                    <br className="hidden lg:inline" /> settle privacy rights.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
