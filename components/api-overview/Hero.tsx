import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PILLARS: { key: string; icon: string; text: ReactNode }[] = [
  {
    key: "auth",
    icon: "/images/api-overview/icons/pillar-1.svg",
    text: (
      <>
        Use only your approved version’s auth
        <br className="hidden xl:inline" /> method
      </>
    ),
  },
  {
    key: "scopes",
    icon: "/images/api-overview/icons/pillar-2.svg",
    text: (
      <>
        Scopes are one layer — org, tenant,
        <br className="hidden xl:inline" /> dataset also apply
      </>
    ),
  },
  {
    key: "specimen",
    icon: "/images/api-overview/icons/pillar-3.svg",
    text: (
      <>
        Every endpoint and token shown is a
        <br className="hidden xl:inline" /> specimen
      </>
    ),
  },
  {
    key: "separation",
    icon: "/images/api-overview/icons/pillar-4.svg",
    text: "ZoiQuest and ZoikoVertex stay separate",
  },
];

/** Section 01 — HERO (Authenticate and build with approved APIs.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#062A2E] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(90% 95% at 78% 38%, #0B5A65 0%, #07424A 45%, #062A2E 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(36% 46% at 82% 30%, rgba(91, 227, 214, 0.16) 0%, rgba(91, 227, 214, 0) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-[74px] lg:pt-[114px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-10 xl:grid-cols-[1fr_540px] xl:gap-[40px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[12.5px] font-bold uppercase leading-[20px] tracking-[0.14em] text-[#4FE0D0]">
                Data &amp; Trust / Developers
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-6 text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl xl:text-[64px] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              Authenticate
              <br />
              and build with
              <br />
              <span className="text-[#00C8B8]">approved</span> APIs.
            </h1>

            <p
              className="animate-zq-fade-up mt-6 max-w-[655px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              Understand how to check whether access exists, authenticate
              safely,
              <br className="hidden lg:inline" /> read what authorization scopes
              mean, and find the approved
              <br className="hidden lg:inline" /> reference material — before you
              write a single line against ZoiQuest.
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Request API access</span>
                <Image
                  src="/images/api-overview/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#start-here"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-semibold leading-[25.6px] text-white transition-colors hover:bg-white/15"
              >
                <span>Start here</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative aspect-[540/469] w-full overflow-hidden rounded-[28px] border border-white/[0.18] shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/api-overview/hero-specimen.png"
              alt="Illustrative local search specimen with map pins and a result list"
              fill
              priority
              sizes="(min-width: 1280px) 540px, (min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/[0.12] pt-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => (
            <div key={item.key} className="flex flex-col gap-3">
              <span className="flex size-10 items-center justify-center rounded-[11px] border border-[#00C8B8]/[0.28] bg-[#00C8B8]/[0.14]">
                <Image
                  src={item.icon}
                  alt=""
                  width={19}
                  height={19}
                  unoptimized
                  className="size-[19px]"
                />
              </span>
              <p className="max-w-[296px] text-[14px] font-semibold leading-[18.2px] tracking-[-0.25px] text-[#EAFFF9]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
