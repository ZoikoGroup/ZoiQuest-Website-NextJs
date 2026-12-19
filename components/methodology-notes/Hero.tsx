import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/methodology-notes/";
const ICON = "/images/methodology-notes/icons/";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#07282C] text-white lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "linear-gradient(134deg, rgba(7, 40, 44, 0.94) 0%, rgba(10, 58, 64, 0.82) 45%, rgba(10, 58, 64, 0.42) 100%)",
      }}
    >
      <div
        className={`relative z-10 ${CONTAINER} pb-14 pt-14 text-center sm:pt-20 lg:pb-[76px] lg:pt-[86px]`}
      >
        <div className="mx-auto flex max-w-[920px] flex-col items-center">
          <p className="animate-zq-fade-up text-[13px] font-semibold uppercase tracking-[0.12em] text-[#8FE0D6]">
            Research &amp; insights
          </p>

          <h1
            className="animate-zq-fade-up mt-4 text-[40px] font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl lg:text-[68px]"
            style={{ animationDelay: "100ms" }}
          >
            Methodology notes.
            <span className="block text-[#00C8B8]">
              How every number
              <br className="hidden sm:inline" /> is made.
            </span>
          </h1>

          <p
            className="animate-zq-fade-up mt-6 max-w-[768px] text-base leading-[1.65] text-white/85 sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            The public explanation behind our research: what was asked, who was
            sampled, how metrics are defined, what&apos;s missing and how sure we
            are. Every method links to the exact study and version it supports.
          </p>

          <div
            className="animate-zq-fade-up mt-8 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "300ms" }}
          >
            <Link
              href="#method-families"
              className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-7 text-[15px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
            >
              <span>Browse method families</span>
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
              href="#anatomy"
              className="inline-flex h-[52px] items-center rounded-full border border-white/35 bg-white/12 px-7 text-[15px] font-semibold text-white backdrop-blur-[4px] transition-colors hover:bg-white/20"
            >
              What a method note covers
            </Link>
          </div>
        </div>

        <div
          className="animate-zq-fade-up mx-auto mt-12 max-w-[1241px] rounded-[18px] border border-white/15 bg-white/5 p-3 sm:mt-14 sm:p-4"
          style={{ animationDelay: "380ms" }}
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] sm:aspect-[1209/620]">
            <Image
              src={`${IMG}hero-methodology.webp`}
              alt="Research methodology documentation and studio desk setup"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1209px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
