import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

const ICON = "/images/data-protection/icons/";

export default function RightsRequests() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="relative mx-auto max-w-[1411px] overflow-hidden rounded-[36px] bg-[#07353C] px-6 py-16 text-white sm:px-12 lg:rounded-[48px] lg:px-[100px] lg:py-[114px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "rgba(7, 40, 44, 0.88)",
          }}
        />

        <div className="relative z-10">
          <div className="mx-auto max-w-[780px] text-center">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Rights &amp; requests
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Three kinds of request, three separate paths"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
            <Reveal delay={0.08}>
              <p className="mx-auto mt-4 max-w-[680px] text-[17px] leading-[28px] text-[#C9DADB]">
                Individual privacy rights, enterprise support and contractual
                data export are handled separately, so you never have to put
                personal details into a sales form.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Reveal delay={0.05}>
              <article className="flex h-full flex-col justify-between gap-4 rounded-[20px] border border-white/18 bg-white/6 p-[29px]">
                <div className="flex flex-col gap-4">
                  <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#00C8B8]/16">
                    <Image
                      src={`${ICON}request-privacy.svg`}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <h3 className="text-[19px] font-bold text-white">
                    Individual privacy rights
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#C9DADB]">
                    Access, correction or deletion requests go through the
                    Privacy Center and its published notice.
                  </p>
                </div>
                <Link
                  href="/#privacy-policy"
                  className="inline-flex items-center gap-2 pt-2 text-[16px] font-bold text-[#00C8B8] transition-opacity hover:opacity-85"
                >
                  <span>Go to Privacy Center</span>
                  <Image
                    src={`${ICON}link-arrow-cyan.svg`}
                    alt=""
                    width={16}
                    height={16}
                    unoptimized
                  />
                </Link>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="flex h-full flex-col justify-between gap-4 rounded-[20px] border border-white/18 bg-white/6 p-[29px]">
                <div className="flex flex-col gap-4">
                  <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#00C8B8]/16">
                    <Image
                      src={`${ICON}request-support.svg`}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <h3 className="text-[19px] font-bold text-white">
                    Enterprise support
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#C9DADB]">
                    Account administrators raise data-handling questions through
                    approved support channels.
                  </p>
                </div>
                <Link
                  href="/#help-center"
                  className="inline-flex items-center gap-2 pt-2 text-[16px] font-bold text-[#00C8B8] transition-opacity hover:opacity-85"
                >
                  <span>Visit the Help center</span>
                  <Image
                    src={`${ICON}link-arrow-cyan.svg`}
                    alt=""
                    width={16}
                    height={16}
                    unoptimized
                  />
                </Link>
              </article>
            </Reveal>

            <Reveal delay={0.15}>
              <article className="flex h-full flex-col justify-between gap-4 rounded-[20px] border border-dashed border-white/30 bg-white/6 p-[29px]">
                <div className="flex flex-col gap-4">
                  <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#00C8B8]/16">
                    <Image
                      src={`${ICON}request-export.svg`}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <h3 className="text-[19px] font-bold text-white">
                    Contractual data export
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#C9DADB]">
                    Export or return of customer data under your agreement. The
                    route will appear here once it&apos;s tested and staffed.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 pt-2 text-[14px] font-bold text-[#B7CCCD]">
                  <Image
                    src={`${ICON}request-pending.svg`}
                    alt=""
                    width={16}
                    height={16}
                    unoptimized
                  />
                  <span>Not yet available</span>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
