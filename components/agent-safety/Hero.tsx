import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";
import { CONTAINER, Lines } from "./ui";

/** Section 01 — HERO (Agent safety. Policy-led execution.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#062A2E] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(90% 122% at 78% 38%, #0B5A65 0%, #07424A 45%, #062A2E 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(36% 54% at 82% 30%, rgba(91, 227, 214, 0.14) 0%, rgba(91, 227, 214, 0) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[120px] lg:pt-[100px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_500px] xl:gap-[36px] min-[1400px]:grid-cols-[1fr_540px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[17.85px] tracking-[0.2em] text-[#5BE3D6]">
                Governance
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-6 text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl xl:text-[64px] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              Agent safety.
              <br />
              <span className="text-[#00C8B8]">
                Policy-led
                <br />
                execution.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 max-w-[676px] min-[1400px]:max-w-none text-base leading-7 text-white/85 sm:text-[17.5px] sm:leading-[29px] min-[1400px]:text-[19px] min-[1400px]:leading-[31px]"
              style={{ animationDelay: "180ms" }}
            >
              <Lines
                lines={[
                  "How any automated or agent-started action in ZoiQuest is meant to be",
                  "constrained, reviewed, denied, recorded and stopped. This page",
                  "explains the design, which is intended to protect people, data and",
                  "systems. It doesn't claim that every control is live.",
                ]}
              />
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4 sm:flex-nowrap"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#intent-to-execution"
                className="inline-flex h-14 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>See how safeguards are designed</span>
                <ArrowRightIcon className="size-[18px] shrink-0" />
              </Link>

              <Link
                href="#risk-tiers"
                className="inline-flex h-14 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15"
              >
                View risk tiers
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative mx-auto aspect-[680/609] w-full max-w-[560px] xl:-mr-10"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/agent-safety/hero-developers-reviewing-code.webp"
              alt="Two developers reviewing code on a laptop and a monitor"
              fill
              priority
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 460px, 100vw"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
