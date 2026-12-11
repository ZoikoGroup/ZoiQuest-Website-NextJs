import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const EVIDENCE_ITEMS = [
  {
    text: "Proposed design, not a live audit service",
    icon: "/images/audit-and-decision/icons/status-1.svg",
  },
  {
    text: "Coverage: unverified",
    icon: "/images/audit-and-decision/icons/status-2.svg",
  },
  {
    text: "Reviewed [REVIEW DATE]",
    icon: "/images/audit-and-decision/icons/status-3.svg",
  },
];

/** Section 01 — HERO (Audit & decision trail. What decisions record.) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#07353C] lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0A3D44]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(7, 40, 44, 0.97) 0%, rgba(7, 40, 44, 0.88) 50%, rgba(7, 40, 44, 0.55) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-14 sm:py-16 lg:pb-[78px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,658fr)_minmax(0,518fr)] lg:gap-8 min-[1400px]:gap-[64px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[12px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[4px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[20.49px] tracking-[0.22em] text-[#00C8B8] min-[1400px]:text-[15px]">
                Governance
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-[16px] text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(48px,4.5vw,66px)] lg:leading-[1.04] min-[1400px]:text-[68px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">Audit &amp; decision</span>
              <br />
              <span className="xl:whitespace-nowrap">
                trail.{" "}
                <span className="text-[#00C8B8]">What decisions</span>
              </span>
              <br />
              <span className="text-[#00C8B8]">record.</span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 text-base leading-7 text-[#C9DADB] sm:text-[17px] sm:leading-[28px] lg:text-[clamp(14.5px,1.26vw,18px)] lg:leading-[1.6] lg:tracking-[-0.01em] min-[1400px]:text-[18.5px] min-[1400px]:leading-[30.4px] min-[1400px]:tracking-[-0.01em]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                An audit record can help explain what was evaluated, which rule
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                applied and what was observed afterwards. This page explains
                what a
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                decision record would contain, what it leaves out, and where its
              </span>
              <br className="hidden xl:inline" /> coverage stops.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#record-anatomy"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[15px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9] min-[1400px]:text-[16px]"
              >
                <span>Learn what a record shows</span>
                <Image
                  src="/images/audit-and-decision/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="/approve-governed-actions"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-white/35 bg-white/[0.06] px-[27px] text-[15px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15 min-[1400px]:text-[16px]"
              >
                <span>How Agent Safety limits actions</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative pb-6 lg:pb-0"
            style={{ animationDelay: "160ms" }}
          >
            <div className="relative aspect-[518/388] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/images/audit-and-decision/hero-audit.png"
                alt="Engineers inspecting audit and decision logs"
                fill
                priority
                sizes="(min-width: 1400px) 518px, (min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 -mt-12 mx-4 flex items-center gap-3.5 rounded-[16px] bg-white px-[18px] py-4 shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:mx-0 lg:absolute lg:-bottom-7 lg:-left-4 lg:mt-0 lg:w-[336px]">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                <Image
                  src="/images/audit-and-decision/icons/hero-card-icon.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-bold leading-[20.49px] text-[#0C2E30]">
                  Recorded ≠ executed
                </p>
                <p className="mt-0.5 text-[12.5px] leading-[17.76px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[13px]">
                  <span className="lg:whitespace-nowrap">
                    A recorded decision doesn&apos;t prove the
                  </span>
                  <br className="hidden lg:inline" /> action happened
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="animate-zq-fade-up mt-12 flex flex-col gap-4 rounded-[18px] border border-white/[0.18] bg-white/[0.04] px-6 py-5 lg:mt-[54px] lg:min-h-[68px] lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-6 lg:px-[29px] lg:py-4"
          style={{ animationDelay: "320ms" }}
        >
          <p className="text-[16px] font-bold leading-[21.86px] text-white">
            Evidence status
          </p>

          {EVIDENCE_ITEMS.map((item) => (
            <div key={item.text} className="flex items-center gap-2.5">
              <Image
                src={item.icon}
                alt=""
                width={18}
                height={18}
                unoptimized
                className="size-[18px] shrink-0"
              />
              <span className="text-[14px] leading-[20.49px] text-[#C9DADB] min-[1400px]:text-[15px]">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
