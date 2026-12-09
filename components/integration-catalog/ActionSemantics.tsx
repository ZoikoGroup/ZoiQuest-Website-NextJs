import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ACTIONS = [
  {
    title: "Connect",
    description: "A live authorization and connection path.",
    rule: "Only if tested, live & entitled",
    icon: "/images/integration-catalog/icons/action-connect.svg",
    iconBg: "bg-[#E2F7F4]",
  },
  {
    title: "View docs",
    description: "Verified reference for this connector.",
    rule: "Only if signed docs exist",
    icon: "/images/integration-catalog/icons/action-docs.svg",
    iconBg: "bg-[#EEF4F4]",
  },
  {
    title: "Request information",
    description: "A staffed, privacy-safe intake route.",
    rule: "For gated or invite-only",
    icon: "/images/integration-catalog/icons/action-request.svg",
    iconBg: "bg-[#EEF4F4]",
  },
  {
    title: "Unavailable",
    description: "A truthful disabled state.",
    rule: "No simulated install, ever",
    icon: "/images/integration-catalog/icons/action-unavailable.svg",
    iconBg: "bg-[#F1F4F5]",
  },
];

/** Section 07 — The action matches the truth (What the button can say — and when) */
export default function ActionSemantics() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">
                The action matches the truth
              </span>
            </p>

            <SplitText
              as="h2"
              text="What the button can say — and when"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              The action on a card is governed by evidence. A “Connect” is a
              promise of a working
              <br className="hidden md:inline" /> path, so it only appears when
              that path is real.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
          {ACTIONS.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="flex h-full flex-col justify-between rounded-[16px] border border-[#DCE8E8] bg-white p-[25px]">
                <div>
                  <span
                    className={`flex size-[42px] items-center justify-center rounded-[11px] ${item.iconBg}`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={17}
                      height={17}
                      unoptimized
                      className="size-[17px]"
                    />
                  </span>

                  <h3 className="mt-[16px] text-[16px] font-bold leading-[17.28px] tracking-[-0.018em] text-[#0C2E30]">
                    {item.title}
                  </h3>

                  <p className="mt-[6px] text-[13.5px] leading-[20.25px] text-[#51696B]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#DCE8E8] pt-[9px] text-[12px] font-semibold leading-[19.2px] text-[#0A6B66]">
                  {item.rule}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
