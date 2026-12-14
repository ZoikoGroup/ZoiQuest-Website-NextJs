import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/documentation/";
const ICON = "/images/documentation/icons/";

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
              Documentation.{" "}
              <span className="block text-[#00C8B8]">
                Technical and user guidance.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[640px] text-lg leading-[1.6] text-[#C9DADB] sm:text-[19px]"
              style={{ animationDelay: "220ms" }}
            >
              Task-first guides for using ZoiQuest, written for the version
              you&apos;re on. Every guide shows what it needs, the steps, the
              expected result and how to recover. It&apos;s published only once
              the feature behind it is verified.
            </p>

            <div
              className="animate-zq-fade-up w-full max-w-[540px] pt-2"
              style={{ animationDelay: "320ms" }}
            >
              <label
                htmlFor="docs-search"
                className="mb-2.5 block text-[13px] font-semibold tracking-[0.02em] text-[#9BBEC1]"
              >
                Search documentation
              </label>
              <div className="flex h-[56px] items-center justify-between gap-3 rounded-[14px] border border-white/25 bg-white/8 px-4 backdrop-blur-sm">
                <input
                  id="docs-search"
                  type="search"
                  disabled
                  readOnly
                  value=""
                  placeholder="Search opens once guides are published"
                  aria-label="Search documentation"
                  className="w-full cursor-not-allowed bg-transparent text-[15px] text-white placeholder:text-[#9BBEC1] focus:outline-none"
                />
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Image
                    src={`${ICON}search.svg`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </div>

          <div
            className="animate-zq-fade-up mx-auto w-full max-w-[518px]"
            style={{ animationDelay: "260ms" }}
          >
            <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[#0D444B] shadow-2xl lg:rounded-[32px]">
              <Image
                src={`${IMG}hero-documentation.webp`}
                alt="People reviewing ZoiQuest technical and user documentation together"
                width={518}
                height={346}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
