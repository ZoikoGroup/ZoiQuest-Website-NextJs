import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/methodology-notes/";
const ICON = "/images/methodology-notes/icons/";

export default function UncertaintySection() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[508px_1fr] lg:gap-14">
          <Reveal delay={100}>
            <div className="relative h-[380px] w-full overflow-hidden rounded-[20px] sm:h-[508px]">
              <Image
                src={`${IMG}uncertainty-visual.webp`}
                alt="Statistical precision and uncertainty reporting illustration"
                fill
                sizes="(max-width: 1024px) 100vw, 508px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="max-w-[668px]">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Uncertainty
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="If we can't estimate it, we say why" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                A range shows how precise an estimate is, and only where the
                method supports one. Otherwise the note explains why, instead of
                inventing precision.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Reveal delay={160}>
                <article className="flex h-full flex-col rounded-[16px] border border-[#CBE7E3] bg-white p-6">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E2F7F4] px-3 py-1 text-xs font-bold text-[#0A6B66]">
                    <Image
                      src={`${ICON}badge-estimable.svg`}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>Estimable</span>
                  </div>
                  <p className="mt-5 font-mono text-xl font-extrabold text-[#0C2E30]">
                    [ESTIMATE]
                  </p>
                  <p className="mt-2 text-sm leading-[1.6] text-[#4C6669]">
                    95% interval [LOW]–[HIGH], method: [ESTIMATOR]
                  </p>
                </article>
              </Reveal>

              <Reveal delay={220}>
                <article className="flex h-full flex-col rounded-[16px] border border-[#DCE6E6] bg-white p-6">
                  <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#EEF3F3] px-3 py-1 text-xs font-bold text-[#51696B]">
                    <Image
                      src={`${ICON}badge-not-estimable.svg`}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>Not estimable</span>
                  </div>
                  <p className="mt-5 text-xl font-extrabold text-[#0C2E30]">
                    No interval shown
                  </p>
                  <p className="mt-2 text-sm leading-[1.6] text-[#4C6669]">
                    Reason: the sample wasn&apos;t random, so a range would be
                    misleading.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
