import { Reveal } from "@/components/home";
import {
  BotIcon,
  FingerprintIcon,
  ReceiptIcon,
  ScaleIcon,
  UserCheckIcon,
  WorkflowIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, Lines, SplitIntro } from "./ui";

const STEPS: { icon: IconComponent; title: string; body: string[] }[] = [
  {
    icon: FingerprintIcon,
    title: "Actor intent",
    body: ["An authenticated", "person or service", "makes a request."],
  },
  {
    icon: BotIcon,
    title: "Agent plan",
    body: ["A proposed step,", "treated as untrusted", "input."],
  },
  {
    icon: ScaleIcon,
    title: "Policy check",
    body: [
      "Identity, data rights",
      "and the tool allowlist",
      "are checked on the",
      "server.",
    ],
  },
  {
    icon: UserCheckIcon,
    title: "Human review",
    body: ["Required when the", "risk tier calls for it,", "and time-bound."],
  },
  {
    icon: WorkflowIcon,
    title: "Execution",
    body: ["Side effects are", "checked again just", "before the tool runs."],
  },
  {
    icon: ReceiptIcon,
    title: "Receipt",
    body: [
      "The decision is",
      "recorded with a",
      "reference and a",
      "redacted reason.",
    ],
  },
];

/** Section 03 — From intent to execution (Every action passes independent checks) */
export default function ExecutionFlow() {
  return (
    <section
      id="intent-to-execution"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          tone="dark"
          eyebrow="From intent to execution"
          lines={["Every action passes", "independent checks"]}
          lead={
            <Lines
              lines={[
                "Policy is re-evaluated on each execution request. Displaying a page",
                "or a plan never authorizes a tool to run.",
              ]}
            />
          }
        />

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3 xl:grid-cols-6">
          {STEPS.map(({ icon: Icon, title, body }, i) => {
            const last = i === STEPS.length - 1;
            return (
              <li key={title} className="h-full">
                <Reveal delay={i * 60} className="h-full">
                  <div
                    className={`flex h-full flex-col rounded-[16px] border p-5 ${
                      last
                        ? "border-[#1C6B70] bg-[#10535A]"
                        : "border-white/10 bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`flex size-10 items-center justify-center rounded-[10px] ${
                          last
                            ? "bg-white/15 text-white"
                            : "bg-[#10474D] text-[#5BE3D6]"
                        }`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <span className="text-[13px] font-medium text-white/45">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 text-[19px] font-bold leading-[25.95px] text-white">
                      {title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[23px] text-[#A9C2C3]">
                      <Lines lines={body} />
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
