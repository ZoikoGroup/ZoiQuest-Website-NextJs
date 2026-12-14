import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const WITHDRAWAL_STEPS = [
  {
    num: "1",
    title: "New use is blocked",
    description: "From the moment the change is recorded.",
  },
  {
    num: "2",
    title: "Caches and queued exports are invalidated",
    description: "Dependent copies are tracked down.",
  },
  {
    num: "3",
    title: "Clean-up is tracked",
    description: "It's never marked complete before it's confirmed.",
  },
  {
    num: "4",
    title: "A dated note is published",
    description:
      "The original evidence stays available for review, as policy allows.",
  },
];

/** Section 12 — Changes & withdrawal (When a grant changes or is withdrawn) */
export default function RevocationCorrection() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_450px] lg:gap-10 min-[1400px]:grid-cols-[628px_548px] min-[1400px]:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Changes &amp; withdrawal
              </p>

              <SplitText
                as="h2"
                lines={["When a grant changes or is", "withdrawn"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[13px] leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  An expired grant, a revoked grant or a dispute triggers the
                  same general steps.
                </span>
                <br className="hidden xl:inline" /> We don&apos;t promise a
                fixed notice period unless it&apos;s approved in a contract.
              </p>

              <ol className="mt-8 flex flex-col gap-3.5">
                {WITHDRAWAL_STEPS.map((step) => (
                  <li key={step.num} className="flex items-start gap-3.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#10535A] text-[14px] font-bold leading-[19.12px] text-white">
                      {step.num}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15.5px] font-bold leading-[21.86px] text-[#0C2E30] min-[1400px]:text-[16px]">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-[19.12px] text-[#51696B] min-[1400px]:text-[14px]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="relative aspect-[548/685] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/data-rights-and-licensing/revocation.png"
                alt="Managing license withdrawals and invalidating caches"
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
