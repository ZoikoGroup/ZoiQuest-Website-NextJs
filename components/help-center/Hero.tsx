import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/help-center/";
const ICON = "/images/help-center/icons/";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[36px] bg-[#07353C] text-white lg:rounded-b-[48px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(7, 40, 44, 0.97) 0%, rgba(7, 40, 44, 0.88) 50%, rgba(7, 40, 44, 0.55) 100%)",
      }}
    >
      <div
        className={`relative z-10 ${CONTAINER} pb-20 pt-16 sm:pt-20 lg:pb-[114px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_518px] xl:gap-16">
          <div className="flex min-w-0 flex-col items-start gap-6">
            <div className="animate-zq-fade-up flex items-center gap-3">
              <span className="h-[22px] w-1 shrink-0 rounded-[2px] bg-[#00C8B8]" />
              <span className="text-[15px] font-bold uppercase tracking-[0.22em] text-[#00C8B8]">
                Get help
              </span>
            </div>

            <h1
              className="animate-zq-fade-up text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[72px]"
              style={{ animationDelay: "120ms" }}
            >
              Help center.
              <span className="block text-[#00C8B8]">
                Answers by symptom.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[620px] text-lg leading-[1.6] text-[#C9DADB] sm:text-[19px]"
              style={{ animationDelay: "220ms" }}
            >
              Tell us what&apos;s going wrong and find a reviewed fix: who it
              applies to, safe steps to try and how to check it worked. If it
              doesn&apos;t, we point you to a real support route.
            </p>

            <div
              className="animate-zq-fade-up w-full max-w-[620px] pt-2"
              style={{ animationDelay: "320ms" }}
            >
              <label
                htmlFor="help-search"
                className="mb-2 block block text-[14px] font-bold text-white"
              >
                Describe the problem
              </label>
              <div className="flex h-[58px] items-center gap-2.5 rounded-[14px] border border-white/25 bg-white/8 px-[19px] backdrop-blur-sm">
                <Image
                  src={`${ICON}search.svg`}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <input
                  id="help-search"
                  type="search"
                  disabled
                  readOnly
                  value=""
                  placeholder="Search opens once answers are published"
                  aria-label="Describe the problem"
                  className="w-full cursor-not-allowed bg-transparent text-[16px] text-white placeholder:text-[#A9C4C5] focus:outline-none"
                />
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <Image
                  src={`${ICON}search-warn.svg`}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-[13px] text-[#FCD9C4]">
                  Never type passwords, tokens or customer data into search.
                </p>
              </div>
            </div>
          </div>

          <div
            className="animate-zq-fade-up mx-auto w-full max-w-[518px]"
            style={{ animationDelay: "260ms" }}
          >
            <div className="relative h-[300px] w-full overflow-hidden rounded-[16px] border border-white/15 bg-[#0D444B] shadow-2xl sm:h-[410px]">
              <Image
                src={`${IMG}hero-help-center.webp`}
                alt="People resolving product questions using ZoiQuest Help center"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 518px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
