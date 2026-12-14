import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 01 — HERO (A catalog of what’s real, not a wish list.) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#EAF4F3] lg:rounded-b-[80px]">
      <div
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[143px] lg:pt-[115px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-10 xl:grid-cols-[1fr_500px] xl:gap-[40px]">
          <div className="flex flex-col items-start">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#00C8B8]">
              Data &amp; Trust / Developers
            </p>

            <h1
              className="animate-zq-fade-up mt-[19px] text-[42px] font-bold leading-[1.02] tracking-[-0.025em] text-[#0A3A40] sm:text-6xl xl:text-[64px] min-[1400px]:text-[72px] min-[1400px]:leading-[73.44px]"
              style={{ animationDelay: "90ms" }}
            >
              A catalog of
              <br />
              what’s real, not
              <br />a wish list.
            </h1>

            <p
              className="animate-zq-fade-up mt-[19px] max-w-[611px] text-lg leading-7 text-[#073D48] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              Browse supported connectors by their actual state, direction and
              <br className="hidden lg:inline" /> access conditions — so you can
              tell what’s available to your
              <br className="hidden lg:inline" /> organization from what’s
              invitation-only, conditional or still in
              <br className="hidden lg:inline" /> development.
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-[15px]"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Request integration information</span>
                <Image
                  src="/images/integration-catalog/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#connector-states"
                className="inline-flex h-14 items-center justify-center rounded-full border border-[#07282C] bg-white/[0.12] px-6 text-[16px] font-semibold leading-[25.6px] text-[#0A3A40] backdrop-blur-[4px] transition-colors hover:bg-[#07282C]/[0.06]"
              >
                <span>See connector states</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative aspect-[500/375] w-full overflow-hidden rounded-[18px] border border-white/[0.12] shadow-[0_24px_60px_rgba(7,40,44,0.16)]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/integration-catalog/hero-team.png"
              alt="A team researching the questions behind AI discovery"
              fill
              priority
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 440px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
