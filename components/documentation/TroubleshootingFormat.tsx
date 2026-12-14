import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/documentation/icons/";

const CARDS = [
  {
    number: "01",
    title: "Symptom",
    description:
      "The exact message, status code, or UI state you actually see — described without asking for customer payloads.",
    icon: "trouble-symptom.svg",
  },
  {
    number: "02",
    title: "Diagnosis",
    description:
      "Read-only checks you can run locally or in workspace settings to narrow down what caused it.",
    icon: "trouble-diagnosis.svg",
  },
  {
    number: "03",
    title: "Recovery",
    description:
      "Safe steps to get back to working order, starting with the lowest-impact fix first.",
    icon: "trouble-recovery.svg",
  },
  {
    number: "04",
    title: "Escalate",
    description:
      "Exactly what details to copy for Support — timestamps and error IDs only, never secrets or private tokens.",
    icon: "trouble-escalate.svg",
  },
] as const;

export default function TroubleshootingFormat() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[560px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Troubleshooting guides
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="From symptom to fix, safely"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[460px] text-[16px] leading-[1.6] text-[#51696B]">
              Each troubleshooting guide resolves one verified symptom, without
              asking you to share private logs or tokens.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card, i) => (
            <Reveal key={card.number} delay={0.05 * i}>
              <div className="flex h-full flex-col rounded-[18px] border border-[#E3ECEC] bg-[#F8FBFB] p-[22px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[13px] font-bold tracking-[0.06em] text-[#0A6B66]">
                    {card.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2F7F4]">
                    <Image
                      src={`${ICON}${card.icon}`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <h3 className="mt-5 text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[#51696B]">
                  {card.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
