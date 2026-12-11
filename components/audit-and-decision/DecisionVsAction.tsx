import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const OBSERVATIONS: {
  pill: string;
  title: string;
  description: ReactNode;
  footer: string;
  image: string;
  icon: string;
}[] = [
  {
    pill: "01 · Decision",
    title: "Policy decided",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          The evaluator returned allow, deny or review for a
        </span>
        <br className="hidden lg:inline" /> request under a specific rule
        version.
      </>
    ),
    footer: "Proves: what policy said",
    image: "/images/audit-and-decision/step-card-1.png",
    icon: "/images/audit-and-decision/icons/obs-1.svg",
  },
  {
    pill: "02 · Execution",
    title: "Action attempted",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A tool or service tried the operation. Its result may
        </span>
        <br className="hidden lg:inline" /> be confirmed, failed or uncertain.
      </>
    ),
    footer: "Proves: that a try was observed",
    image: "/images/audit-and-decision/step-card-2.png",
    icon: "/images/audit-and-decision/icons/obs-2.svg",
  },
  {
    pill: "03 · Evidence",
    title: "Effect observed",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A downstream system confirmed the effect
        </span>
        <br className="hidden lg:inline" /> happened, and its source is named.
      </>
    ),
    footer: "Proves: the outcome, as that source reports it",
    image: "/images/audit-and-decision/step-card-3.png",
    icon: "/images/audit-and-decision/icons/obs-3.svg",
  },
];

/** Section 04 — Decision vs action (Three separate observations) */
export default function DecisionVsAction() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Decision vs action
              </p>

              <SplitText
                as="h2"
                text="Three separate observations"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[38px] xl:leading-[44px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                An allowed decision doesn&apos;t prove the action was attempted,
                and an
              </span>
              <br className="hidden lg:inline" />{" "}
              <span className="lg:whitespace-nowrap">
                attempt doesn&apos;t prove it succeeded. Each one needs its own
              </span>
              <br className="hidden lg:inline" /> evidence.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3 min-[1400px]:gap-6">
          {OBSERVATIONS.map((card, index) => (
            <Reveal key={card.title} delay={index * 60}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[395/247] w-full">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1400px) 397px, (min-width: 1024px) 31vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex h-[28px] items-center rounded-full bg-white px-2.5 text-[12px] font-bold leading-[16.39px] text-[#10535A]">
                    {card.pill}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 min-[1400px]:p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={card.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px] shrink-0"
                      />
                      <h3 className="text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                        {card.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-[11.5px] leading-[19px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13.5px] min-[1400px]:leading-[23px] min-[1400px]:tracking-[-0.01em]">
                      {card.description}
                    </p>
                  </div>

                  <p className="mt-4 text-[12.5px] font-semibold leading-[17.76px] text-[#0A6B66] min-[1400px]:text-[13px]">
                    {card.footer}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-12 flex items-center justify-center gap-3 rounded-[16px] bg-[#E2F7F4] px-5 py-4 text-center lg:mt-[64px]">
            <Image
              src="/images/audit-and-decision/icons/callout-info.svg"
              alt=""
              width={20}
              height={20}
              unoptimized
              className="size-5 shrink-0"
            />
            <p className="text-[14px] font-semibold leading-[20.49px] text-[#0C2E30] min-[1400px]:text-[15px]">
              An allowed decision that was never attempted looks different from
              a successful action, and the trail shows the difference.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
