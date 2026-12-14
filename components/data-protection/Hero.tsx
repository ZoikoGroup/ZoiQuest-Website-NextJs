import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/data-protection/";
const ICON = "/images/data-protection/icons/";

const STATUS_ITEMS = [
  { icon: `${ICON}status-proposed-pill.svg`, text: "Status: Proposed" },
  { icon: `${ICON}status-scope.svg`, text: "Scope: ZoiQuest only" },
  { icon: `${ICON}status-reviewed.svg`, text: "Reviewed as of [REVIEW DATE]" },
  {
    icon: `${ICON}status-retention.svg`,
    text: 'Retention schedule: not established (unknown, not "none")',
  },
] as const;

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] text-white lg:rounded-b-[80px]"
      style={{
        background:
          "radial-gradient(circle at 78% 38%, rgba(11, 90, 101, 1) 0%, rgba(7, 66, 74, 1) 45%, rgba(6, 42, 46, 1) 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
      >
        <Image
          src={`${ICON}hero-mask-pattern.svg`}
          alt=""
          fill
          unoptimized
          className="object-cover"
        />
      </div>

      <div className={`relative z-10 ${CONTAINER} py-16 sm:py-20 lg:py-[114px]`}>
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-[1fr_540px]">
          <div className="flex min-w-0 flex-col items-start gap-6">
            <div className="animate-zq-fade-up flex items-center gap-3.5">
              <span className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]" />
              <span className="text-[15px] font-bold uppercase tracking-[0.22em] text-[#00C8B8]">
                Security &amp; privacy
              </span>
            </div>

            <h1
              className="animate-zq-fade-up text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px] lg:leading-[74.88px]"
              style={{ animationDelay: "120ms" }}
            >
              Data protection.{" "}
              <span className="text-[#00C8B8]">How data is handled.</span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[630px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "220ms" }}
            >
              Data protection covers the whole life of information: the right to
              collect it, then how it&apos;s used, accessed, shared, retained and
              disposed of. Here we explain each stage by source, purpose and
              boundary, and say plainly what is still unknown or depends on a
              signed agreement.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-4 pt-2"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="#lifecycle"
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#00C8B8] px-7 text-base font-semibold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore handling stages</span>
                <Image
                  src={`${ICON}arrow-dark.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#evidence-statements"
                className="inline-flex h-14 items-center rounded-full border border-white/35 bg-white/7 px-7 text-base font-semibold text-white transition-colors hover:bg-white/14"
              >
                <span>View the limits</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative h-[320px] w-full overflow-hidden rounded-[28px] border border-white/18 shadow-[0_30px_70px_0_rgba(0,0,0,0.35)] sm:h-[385px]"
            style={{ animationDelay: "180ms" }}
          >
            <Image
              src={`${IMG}hero-data-protection.webp`}
              alt="Data handling and governance review workspace"
              fill
              sizes="(max-width: 1280px) 100vw, 540px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="mt-14 rounded-[18px] border border-white/18 bg-white/4 px-7 py-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <span className="text-[16px] font-bold text-white">
                Evidence status
              </span>
              {STATUS_ITEMS.slice(0, 3).map((item) => (
                <div key={item.text} className="flex items-center gap-2.5">
                  <Image
                    src={item.icon}
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <span className="text-[15px] text-[#C9DADB]">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              <Image
                src={STATUS_ITEMS[3].icon}
                alt=""
                width={18}
                height={18}
                unoptimized
                className="size-[18px] shrink-0"
              />
              <span className="text-[15px] text-[#C9DADB]">
                {STATUS_ITEMS[3].text}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
