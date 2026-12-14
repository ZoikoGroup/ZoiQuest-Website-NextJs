import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/market-demand/";
const ICONS = "/images/market-demand/icons/";

const FLOW = [
  { icon: `${ICONS}action-research.svg`, label: "Research" },
  { icon: `${ICONS}action-prioritise.svg`, label: "Prioritise" },
  { icon: `${ICONS}action-validate.svg`, label: "Validate" },
] as const;

export default function ResponsibleAction() {
  return (
    <section className="bg-[#F4F8F8] pb-20 pt-4 lg:pb-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-6">
            <div className="relative h-[300px] overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[360px]">
              <Image
                src={`${IMG}action-person-planning.webp`}
                alt="Person reviewing research notes and planning next validation steps"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <div className="text-[13px] font-bold tracking-[0.04em] text-[#0A766F]">
                <span className="text-[#00C8B8]">/</span> Responsible action
              </div>
            </Reveal>
            <SplitText
              as="h2"
              text="Research, prioritise, validate"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.08}>
              <p className="mt-5 text-[16px] leading-[1.6] text-[#4A5F62] sm:text-[17px]">
                Review the source and method, then validate a hypothesis before
                committing resources. Nothing here promises conversions, revenue
                or market size.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
                {FLOW.map((step, i) => (
                  <div key={step.label} className="flex items-center gap-2.5 sm:gap-3">
                    <div className="flex items-center gap-2.5 rounded-full border border-[#DCE8E8] bg-white px-5 py-3 text-[16px] font-semibold text-[#07282C]">
                      <Image
                        src={step.icon}
                        alt=""
                        width={18}
                        height={18}
                        unoptimized
                      />
                      <span>{step.label}</span>
                    </div>
                    {i < FLOW.length - 1 ? (
                      <Image
                        src={`${ICONS}action-arrow.svg`}
                        alt=""
                        width={18}
                        height={18}
                        className="shrink-0"
                        unoptimized
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
