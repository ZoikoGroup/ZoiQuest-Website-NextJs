import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { ArrowRightIcon, ClockAlertIcon } from "./icons";
import { Lines } from "./ui";

/** Section 09 — CTA (Seen an agent do something it shouldn't?) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[420px] max-w-[1416px] items-center justify-center overflow-hidden rounded-[40px] px-6 py-20 text-center sm:px-12 lg:min-h-[493px] lg:rounded-[80px] lg:py-24"
        style={{
          background:
            "radial-gradient(122% 103% at 50% 0%, #0B3E44 0%, #07323A 55%, #062A2E 100%)",
        }}
      >
        <Reveal>
          <div className="relative z-10 mx-auto flex max-w-[850px] flex-col items-center">
            <p className="text-[14px] font-semibold leading-[22.4px] text-[#00C8B8]">
              / Report a safety concern
            </p>

            <SplitText
              as="h2"
              lines={["Seen an agent do something it", "shouldn’t?"]}
              className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[680px] text-base leading-7 text-white/85 sm:text-[18px] sm:leading-[29px] min-[1400px]:max-w-none">
              <Lines
                lines={[
                  "A reviewed route for reporting suspected misuse will appear here once a monitored",
                  "channel is verified. Until then, we don't list an email address or a response time.",
                ]}
              />
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="#intent-to-execution"
                className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Learn how safeguards are designed</span>
                <ArrowRightIcon className="size-[18px]" />
              </Link>

              <span className="inline-flex h-[54px] items-center gap-2.5 rounded-full border border-dashed border-white/35 px-[23px] text-[15px] font-semibold leading-[20.49px] text-[#C9DADB]">
                <ClockAlertIcon className="size-[18px] shrink-0" />
                <span>Reporting route: not yet available</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
