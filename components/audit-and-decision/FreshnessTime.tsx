import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 08 — Freshness & timestamps (When it happened isn't always when we saw it) */
export default function FreshnessTime() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_450px] lg:gap-10 min-[1400px]:grid-cols-[628px_548px] min-[1400px]:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Freshness &amp; timestamps
              </p>

              <SplitText
                as="h2"
                lines={["When it happened isn't", "always when we saw it"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  Each record keeps two times: when the event occurred and when
                  a source
                </span>
                <br className="hidden xl:inline" /> reported it. Events can
                arrive late or not at all, so we don&apos;t promise &ldquo;real
                time&rdquo;.
              </p>

              <div className="mt-8 rounded-[18px] bg-[#F4F8F8] p-5 min-[1400px]:p-6">
                <div className="flex items-center gap-3">
                  <span className="w-[90px] shrink-0 text-[13px] font-bold leading-[17.76px] text-[#10535A]">
                    Occurred
                  </span>
                  <div className="relative h-2 flex-1 rounded-full bg-[#D9E5E5]">
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-[20%] size-4 -translate-y-1/2 rounded-full bg-[#10535A]"
                    />
                  </div>
                </div>

                <div className="mt-3.5 flex items-center gap-3">
                  <span className="w-[90px] shrink-0 text-[13px] font-bold leading-[17.76px] text-[#0A6B66]">
                    Observed
                  </span>
                  <div className="relative h-2 flex-1 rounded-full bg-[#D9E5E5]">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 left-[20%] w-[42%] rounded-full bg-[#9DDDD6]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-[62%] size-4 -translate-y-1/2 rounded-full bg-[#00C8B8]"
                    />
                  </div>
                </div>

                <p className="mt-4 text-[12px] leading-[18px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[12.5px] min-[1400px]:leading-[17.76px] min-[1400px]:tracking-[-0.01em]">
                  <span className="xl:whitespace-nowrap">
                    Lag between the two: [OWNER-DEFINED THRESHOLD]. Times are
                    stored in UTC and shown with
                  </span>
                  <br className="hidden xl:inline" /> an explicit time zone.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="relative aspect-[548/438] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/audit-and-decision/freshness-audit.png"
                alt="Synchronized audit timestamps across distributed systems"
                fill
                sizes="(min-width: 1400px) 548px, (min-width: 1024px) 450px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
