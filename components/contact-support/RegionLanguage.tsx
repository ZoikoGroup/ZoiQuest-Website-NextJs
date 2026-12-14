import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/contact-support/";
const ICON = "/images/contact-support/icons/";

export default function RegionLanguage() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,528px)_1fr] xl:gap-16">
          <Reveal>
            <div className="relative h-[320px] w-full overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-[#F4F8F8] sm:h-[422px]">
              <Image
                src={`${IMG}coverage-support.webp`}
                alt="Regional support coverage and staffing details"
                fill
                sizes="(max-width: 1280px) 100vw, 528px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="flex flex-col gap-9">
            <div className="space-y-3.5">
              <Reveal>
                <p className="text-[14px] font-bold text-[#0A6B66]">
                  / Regions, languages &amp; hours
                </p>
              </Reveal>
              <SplitText
                as="h2"
                text="Coverage we can stand behind"
                className={H2}
              />
              <Reveal delay={0.1}>
                <p className="text-[17px] leading-[1.65] text-[#51696B]">
                  We&apos;ll list regions, languages and opening hours only once
                  they&apos;re actually staffed. Until then they&apos;re marked
                  unknown, not guessed.
                </p>
              </Reveal>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="support-region"
                    className="mb-1.5 block text-[14px] font-bold text-[#0C2E30]"
                  >
                    Your region
                  </label>
                  <select
                    id="support-region"
                    disabled
                    defaultValue="unconfirmed"
                    className="h-12 w-full cursor-not-allowed rounded-[12px] border border-[#C9D9D9] bg-[#EEF3F3]/70 px-4 text-[15px] text-[#51696B] focus:outline-none"
                  >
                    <option value="unconfirmed">
                      Coverage not yet confirmed
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="support-language"
                    className="mb-1.5 block text-[14px] font-bold text-[#0C2E30]"
                  >
                    Language
                  </label>
                  <select
                    id="support-language"
                    disabled
                    defaultValue="en-us"
                    className="h-12 w-full cursor-not-allowed rounded-[12px] border border-[#C9D9D9] bg-[#EEF3F3]/70 px-4 text-[15px] text-[#51696B] focus:outline-none"
                  >
                    <option value="en-us">English (US), others unknown</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-[14px] text-[#51696B]">
                <Image
                  src={`${ICON}hours-clock.svg`}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Support hours: 5 hours , shown only when committed by the
                  support owner.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
