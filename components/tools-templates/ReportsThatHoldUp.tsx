import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 07 — Reports that hold up (Fact, hypothesis, recommendation, unknown) */
export default function ReportsThatHoldUp() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,498px)_minmax(0,498px)] lg:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Reports that hold up
              </p>

              <SplitText
                as="h2"
                lines={["Fact, hypothesis,", "recommendation,", "unknown"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />

              <p className="mt-4 text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[16.5px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
                <span className="xl:whitespace-nowrap">
                  Report templates make readers sort every statement into one
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  of four boxes. A busy executive can tell what&apos;s proven
                  from
                </span>
                <br className="hidden xl:inline" /> what&apos;s a guess in under
                two minutes.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="relative aspect-[498/280] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/tools-templates/reports-hold-up.webp"
                alt="Executive report structure separating facts from hypotheses"
                fill
                sizes="(min-width: 1400px) 498px, (min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
