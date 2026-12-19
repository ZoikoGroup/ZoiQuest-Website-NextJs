import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/zoikovertex-integration/icons/";

const RISK_LEVELS = [
  {
    badge: "Observe",
    icon: "risk-observe.svg",
    pillClass: "bg-[#E2F7F4] text-[#0A6B66]",
    description: "Read-only. Nothing changes.",
  },
  {
    badge: "Draft",
    icon: "risk-draft.svg",
    pillClass: "bg-[#DCE8E8] text-[#10535A]",
    description: "A proposal is prepared, not applied.",
  },
  {
    badge: "Reviewed change",
    icon: "risk-reviewed.svg",
    pillClass: "bg-[#FFF4D6] text-[#7A5A00]",
    description: "Applied only after a person approves.",
  },
  {
    badge: "Blocked",
    icon: "risk-blocked.svg",
    pillClass: "bg-[#FCEDE4] text-[#8A3A12]",
    description: "Not allowed through this path at all.",
  },
] as const;

export default function ActionRiskLevels() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
              / Action risk levels
            </p>
          </Reveal>
          <h2 className={`${H2} mt-3`}>
            <SplitText text="The bigger the change, the more checks it needs" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
              A design model for discussion, not a description of a live
              product.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RISK_LEVELS.map((item, idx) => (
            <Reveal key={item.badge} delay={idx * 60}>
              <article className="flex h-full flex-col justify-between rounded-[16px] border border-[#DCE8E8] bg-white p-[23px]">
                <div
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${item.pillClass}`}
                >
                  <Image
                    src={`${ICON}${item.icon}`}
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item.badge}</span>
                </div>

                <p className="mt-4 text-sm leading-[1.55] text-[#4C6669]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
