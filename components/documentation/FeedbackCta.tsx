import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

const ICON = "/images/documentation/icons/";

export default function FeedbackCta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="mx-auto max-w-[1411px] rounded-[36px] bg-[#07353C] px-6 py-16 text-white sm:px-12 lg:rounded-[48px] lg:px-[100px] lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Feedback &amp; corrections
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Found something wrong or unclear?"
              className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[560px] text-[17px] leading-[1.6] text-[#C9DADB]">
                Tell us when a step no longer matches the product, or a phrase
                leaves room for guesswork. Every confirmed correction is fixed
                and dated transparently.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/help-center"
                  className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                >
                  <span>Visit the Help center</span>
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
                  href="/contact-support"
                  className="inline-flex h-[52px] items-center rounded-full border border-white/25 px-[26px] text-[16px] font-bold text-white transition-colors hover:bg-white/10"
                >
                  Contact support
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            <Reveal delay={0.1}>
              <div className="rounded-[20px] border border-dashed border-[#2C5F64] bg-[#0B3E44] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#134D54]">
                    <Image
                      src={`${ICON}feedback-pending.svg`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-white">
                      Report an issue: not yet available
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#B7CCCD]">
                      Per-page feedback buttons turn on once the first verified
                      guides are published.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-[20px] border border-[#1E4E53] bg-[#0D444B] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10535A]">
                    <Image
                      src={`${ICON}feedback-dated.svg`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-white">
                      Corrections are dated
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#B7CCCD]">
                      Substantive fixes carry a visible review date and change
                      note so readers know what changed and when.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
