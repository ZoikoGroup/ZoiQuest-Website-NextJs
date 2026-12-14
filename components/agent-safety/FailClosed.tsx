import { Reveal } from "@/components/home";
import {
  CircleXIcon,
  GaugeIcon,
  LockIcon,
  ScanEyeIcon,
  ServerOffIcon,
  TimerOffIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, IconTile, Lines, SplitIntro } from "./ui";

const CASES: {
  icon: IconComponent;
  title: string;
  body: string[];
  emphasis?: boolean;
}[] = [
  {
    icon: ServerOffIcon,
    title: "Policy service unavailable",
    body: ["Deny, and keep a redacted reference."],
  },
  {
    icon: LockIcon,
    title: "Unauthorized request",
    body: ["Deny without revealing whether the", "object exists."],
  },
  {
    icon: GaugeIcon,
    title: "Quota reached",
    body: ["Pause, with no silent retries that could", "pile up effects."],
  },
  {
    icon: TimerOffIcon,
    title: "Timeout or uncertain result",
    body: [
      'Mark it "uncertain" and reconcile before',
      "trying again. Refreshing never runs an",
      "action twice.",
    ],
  },
  {
    icon: ScanEyeIcon,
    title: "Suspected injection",
    body: [
      "Quarantine it for review. The suspicious",
      "content is never treated as authority.",
    ],
  },
  {
    icon: CircleXIcon,
    title: "Emergency stop",
    body: [
      "Stops new actions within a scope. It can't",
      "promise instant cancellation, and effects",
      "already carried out may remain.",
    ],
    emphasis: true,
  },
];

/** Section 11 — Failure & incident handling (When in doubt, it fails closed) */
export default function FailClosed() {
  return (
    <section className="w-full bg-white pb-20 lg:pb-[114px]">
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="Failure & incident handling"
          lines={["When in doubt, it fails closed"]}
          lead={
            <Lines
              lines={[
                "If a check can't complete, the action doesn't run. A public page",
                "outage never bypasses the controls that protect execution.",
              ]}
            />
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
          {CASES.map(({ icon: Icon, title, body, emphasis }, i) => (
            <Reveal key={title} delay={(i % 3) * 60} className="h-full">
              <article
                className={`flex h-full gap-4 rounded-[18px] border p-6 ${
                  emphasis
                    ? "border-[#07282C] bg-[#07282C]"
                    : "border-[#E3ECEC] bg-white"
                }`}
              >
                <IconTile className="size-11" dark={emphasis}>
                  <Icon className="size-5" />
                </IconTile>
                <div>
                  <h3
                    className={`text-[19px] font-bold leading-[25.95px] ${
                      emphasis ? "text-white" : "text-[#0C2E30]"
                    }`}
                  >
                    {title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[15px] leading-6 ${
                      emphasis ? "text-[#B9CFD0]" : "text-[#51696B]"
                    }`}
                  >
                    <Lines lines={body} />
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
