import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/security-overview/";
const ICON = "/images/security-overview/icons/";

const PILLS = [
  "No unverified round-the-clock claims",
  "No invented deadlines",
] as const;

const STEPS = [
  {
    num: "01",
    icon: `${ICON}incident-signal.svg`,
    title: "Signal",
    text: "Audit events are captured, with privacy-safe redaction.",
  },
  {
    num: "02",
    icon: `${ICON}incident-triage.svg`,
    title: "Triage",
    text: "A signal is investigated. It isn't treated as an incident yet.",
  },
  {
    num: "03",
    icon: `${ICON}incident-approval.svg`,
    title: "Scoped impact & approval",
    text: "An authorized team confirms the incident. Legal and communications then decide what to say.",
  },
  {
    num: "04",
    icon: `${ICON}incident-notice.svg`,
    title: "Notice & correction",
    text: "A factual, versioned notice is published, and outdated statements are withdrawn.",
  },
] as const;

export default function MonitoringResponse() {
  return (
    <section
      id="monitoring-response"
      className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Monitoring &amp; incident communication
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="An alert is a signal, not a breach"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
            <Reveal delay={0.08}>
              <p className="mt-4 text-[17px] leading-[28px] text-[#B7CCCD]">
                We keep detection signals, triage, confirmed incidents and
                reviewed communications separate. Legally required notices depend
                on approved policies and the circumstances, so we promise no
                universal notification window.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-6 flex flex-wrap gap-4">
                {PILLS.map((label) => (
                  <div key={label} className="flex items-center gap-2">
                    <Image
                      src={`${ICON}monitoring-check.svg`}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                    />
                    <span className="text-[15px] text-white">{label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <div className="relative h-[260px] overflow-hidden rounded-[20px] sm:h-[336px]">
              <Image
                src={`${IMG}monitoring-response.webp`}
                alt="Monitoring triage and incident review workflow"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.num} delay={0.05 * i}>
              <article className="flex h-full flex-col gap-4 rounded-[16px] border border-[#1E4448] bg-[#133236] p-[25px]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex size-10 items-center justify-center rounded-[10px] bg-[#1B4A4F]">
                    <Image
                      src={step.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                    />
                  </div>
                  <span className="text-[13px] text-[#7FA3A5]">{step.num}</span>
                </div>
                <h3 className="text-[19px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-[#B7CCCD]">
                  {step.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
