import { Reveal } from "@/components/home";
import {
  ArrowUpRightIcon,
  CircleXIcon,
  KeyIcon,
  RadarIcon,
  TargetIcon,
  UserCheckIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CenteredIntro, IconTile, Lines } from "./ui";

const PILLARS: { icon: IconComponent; title: string; body: string[] }[] = [
  {
    icon: TargetIcon,
    title: "Purpose & policy binding",
    body: [
      "Each action is tied to a stated purpose and",
      "checked against current policy on the server.",
    ],
  },
  {
    icon: KeyIcon,
    title: "Least privilege",
    body: [
      "Agents get only the tools and resources a task",
      "needs, for as long as it needs them.",
    ],
  },
  {
    icon: UserCheckIcon,
    title: "Human review",
    body: [
      "Sensitive actions need resource-scoped",
      "authority and an independent person to approve",
      "them.",
    ],
  },
  {
    icon: RadarIcon,
    title: "Monitoring",
    body: [
      "Decisions are recorded with redacted reasons, so",
      "behavior can be reviewed afterwards.",
    ],
  },
  {
    icon: CircleXIcon,
    title: "Stop & recovery",
    body: [
      "Authorized operators can revoke pending work or",
      "stop a service, and resuming needs separate",
      "approval.",
    ],
  },
  {
    icon: ArrowUpRightIcon,
    title: "Appeal paths",
    body: [
      "A denied or stopped action can be questioned",
      "through a reviewed route, never by bypassing",
      "policy.",
    ],
  },
];

/** Section 02 — Guardrail pillars (Six safeguards around every action) */
export default function Pillars() {
  return (
    <section
      id="guardrail-pillars"
      className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="Guardrail pillars"
          title="Six safeguards around every action"
          lead={
            <Lines
              lines={[
                "Each pillar is a proposed control. When one is presented as deployed, it will link to the",
                "test and runtime sign-off behind it.",
              ]}
            />
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={(i % 3) * 60} className="h-full">
              <article className="h-full rounded-[18px] border border-[#E3ECEC] bg-white p-7 transition-colors hover:border-[#00C8B8]">
                <IconTile>
                  <Icon className="size-6" />
                </IconTile>
                <h3 className="mt-6 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-[#51696B]">
                  <Lines lines={body} />
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
