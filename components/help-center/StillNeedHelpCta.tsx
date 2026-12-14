import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

const ICON = "/images/help-center/icons/";

export default function StillNeedHelpCta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="mx-auto max-w-[1411px] rounded-[36px] bg-[#07353C] px-6 py-16 text-white sm:px-12 lg:rounded-[48px] lg:px-[100px] lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_minmax(0,504px)] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Still need help?
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Talk to a person through a verified route"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[644px] text-[17px] leading-[1.65] text-[#C9DADB]">
                Contact Support lists only the channels that are actually
                staffed. We&apos;ll never show a ticket number or response time
                unless the system really created one.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-support"
                  className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                >
                  <span>Contact support</span>
                  <Image
                    src={`${ICON}arrow-dark.svg`}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px]"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/documentation"
                  className="inline-flex h-[54px] items-center rounded-full border border-white/35 bg-white/6 px-[27px] text-[16px] font-bold text-white transition-colors hover:bg-white/12"
                >
                  Read the documentation
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="space-y-3">
            <Reveal delay={0.1}>
              <div className="flex items-start gap-3.5 rounded-[16px] border border-dashed border-white/30 bg-white/6 p-[21px]">
                <Image
                  src={`${ICON}cta-chat.svg`}
                  alt=""
                  width={20}
                  height={20}
                  className="mt-0.5 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-[16px] font-bold text-white">
                    Live chat: not offered
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[#C9DADB]">
                    No chat bubble appears until a staffed service is in place.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="flex items-start gap-3.5 rounded-[16px] border border-dashed border-white/30 bg-white/6 p-[21px]">
                <Image
                  src={`${ICON}cta-times.svg`}
                  alt=""
                  width={20}
                  height={20}
                  className="mt-0.5 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-[16px] font-bold text-white">
                    Response times: not published
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[#C9DADB]">
                    Shown only once a support owner commits to them.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
