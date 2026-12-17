import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/zoikovertex-integration/";
const ICON = "/images/zoikovertex-integration/icons/";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#07353C] text-white lg:rounded-b-[48px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(7, 40, 44, 0.97) 0%, rgba(7, 40, 44, 0.88) 50%, rgba(7, 40, 44, 0.55) 100%)",
      }}
    >
      <div
        className={`relative z-10 ${CONTAINER} pb-20 pt-16 sm:pt-20 lg:pb-[114px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_518px] xl:gap-16">
          <div className="flex max-w-[658px] flex-col items-start gap-4">
            <div className="animate-zq-fade-up flex items-center gap-3">
              <span className="h-[22px] w-1 shrink-0 rounded-[2px] bg-[#00C8B8]" />
              <span className="text-[15px] font-bold uppercase tracking-[0.22em] text-[#00C8B8]">
                Developer integration
              </span>
            </div>

            <h1
              className="animate-zq-fade-up text-[40px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[72px]"
              style={{ animationDelay: "100ms" }}
            >
              ZoikoVertex
              <br />
              integration.
              <span className="block text-[#00C8B8]">
                From evidence to
                <br />
                reviewed action.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up text-base leading-[1.6] text-[#C9DADB] sm:text-lg"
              style={{ animationDelay: "200ms" }}
            >
              ZoiQuest helps explain discovery signals. ZoikoVertex is a
              separate product that may carry out reviewed actions where
              it&apos;s released. This page explains how a governed handoff
              between them is designed, and what each side must authorize on its
              own.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-4 pt-2"
              style={{ animationDelay: "300ms" }}
            >
              <Link
                href="#handoff"
                className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[15px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>How the handoff works</span>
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
                href="#two-products"
                className="inline-flex h-[54px] items-center rounded-full border border-white/35 bg-white/6 px-[27px] text-[15px] font-bold text-white transition-colors hover:bg-white/12"
              >
                What stays separate
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative h-[320px] w-full overflow-hidden rounded-[32px] sm:h-[373px]"
            style={{ animationDelay: "260ms" }}
          >
            <Image
              src={`${IMG}hero-integration.webp`}
              alt="Engineers reviewing ZoiQuest evidence and ZoikoVertex governed handoff"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 518px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
