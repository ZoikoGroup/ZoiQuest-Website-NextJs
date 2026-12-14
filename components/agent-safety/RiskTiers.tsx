import { Reveal } from "@/components/home";
import {
  BanIcon,
  CheckIcon,
  ClockIcon,
  EyeIcon,
  FileTextIcon,
  PencilIcon,
  UserCheckIcon,
  XIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, Lines, SplitIntro } from "./ui";

const TIERS: {
  tier: string;
  icon: IconComponent;
  title: string;
  body: string[];
  outcomeIcon: IconComponent;
  outcome: string;
  head: string;
  outcomeColor: string;
}[] = [
  {
    tier: "T0",
    icon: EyeIcon,
    title: "Observe",
    body: ["Read permitted data and", "summarize it. No changes."],
    outcomeIcon: CheckIcon,
    outcome: "Allowed within read scope",
    head: "bg-[#E1F3F1] text-[#0C4F55]",
    outcomeColor: "text-[#0A6B66]",
  },
  {
    tier: "T1",
    icon: PencilIcon,
    title: "Prepare",
    body: ["Create drafts or proposals that", "stay unpublished."],
    outcomeIcon: FileTextIcon,
    outcome: "Draft only, no side effects",
    head: "bg-[#CDEDE8] text-[#0C4F55]",
    outcomeColor: "text-[#0A6B66]",
  },
  {
    tier: "T2",
    icon: UserCheckIcon,
    title: "Reviewed action",
    body: ["Change data, export or notify,", "within scoped policy."],
    outcomeIcon: ClockIcon,
    outcome: "Human approval, time-bound",
    head: "bg-[#10535A] text-white [&_svg]:text-[#5BE3D6]",
    outcomeColor: "text-[#8A5A00]",
  },
  {
    tier: "T3",
    icon: BanIcon,
    title: "Blocked action",
    body: ["Outside policy, data rights or the", "tool allowlist."],
    outcomeIcon: XIcon,
    outcome: "Denied, with a recorded reason",
    head: "bg-[#07282C] text-white [&_svg]:text-[#00C8B8]",
    outcomeColor: "text-[#A3361B]",
  },
];

/** Section 05 — Risk tiers (The higher the risk, the more checks it needs) */
export default function RiskTiers() {
  return (
    <section
      id="risk-tiers"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="Risk tiers · illustrative"
          lines={["The higher the risk, the more", "checks it needs"]}
          lead={
            <Lines
              lines={[
                "A proposed T0–T3 taxonomy. When an action's tier isn't known, it's",
                "assessed case by case. Nothing is assumed safe.",
              ]}
            />
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] xl:grid-cols-4">
          {TIERS.map((t, i) => {
            const Icon = t.icon;
            const OutcomeIcon = t.outcomeIcon;
            return (
              <Reveal key={t.tier} delay={i * 60} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                  <div
                    className={`flex items-center justify-between px-6 py-6 ${t.head}`}
                  >
                    <span className="text-[30px] font-bold leading-none tracking-[-0.02em]">
                      {t.tier}
                    </span>
                    <Icon className="size-6" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      {t.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-6 text-[#51696B]">
                      <Lines lines={t.body} />
                    </p>
                    <p
                      className={`mt-5 flex items-center gap-2 border-t border-[#E3ECEC] pt-4 text-[14px] font-semibold ${t.outcomeColor}`}
                    >
                      <OutcomeIcon className="size-4 shrink-0" />
                      {t.outcome}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
