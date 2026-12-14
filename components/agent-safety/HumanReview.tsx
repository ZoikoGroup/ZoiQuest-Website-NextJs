import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import {
  CheckIcon,
  CircleXIcon,
  HelpCircleIcon,
  TimerResetIcon,
  UsersIcon,
  XIcon,
  type IconComponent,
} from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, IconTile, Lines } from "./ui";

const POINTS: { icon: IconComponent; title: string; body: string[] }[] = [
  {
    icon: UsersIcon,
    title: "Separation of duties",
    body: ["The person who requests an action can't approve it."],
  },
  {
    icon: TimerResetIcon,
    title: "Expiry & re-approval",
    body: [
      "Approvals expire on the server. If the policy or context changes, the action",
      "needs approving again.",
    ],
  },
  {
    icon: CircleXIcon,
    title: "Revocation",
    body: [
      "Pending work can be revoked. External effects that have already happened",
      "may remain.",
    ],
  },
];

/** Section 06 — Human in the loop (Approval is scoped, time-bound and revocable) */
export default function HumanReview() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_590px] xl:gap-16 min-[1400px]:grid-cols-[588px_1fr]`}
      >
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[588/471] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/agent-safety/human-in-the-loop-reviewer.webp"
                alt="A reviewer checking a pending action on a laptop"
                fill
                sizes="(min-width: 1024px) 588px, 100vw"
                className="object-cover"
              />
            </div>

            <div
              aria-label="Reviewer choices, illustrative"
              className="relative mx-4 -mt-16 rounded-[16px] bg-white p-4 shadow-[0_18px_50px_rgba(7,40,44,0.14)] sm:absolute sm:inset-x-6 sm:bottom-6 sm:mx-0 sm:mt-0"
            >
              <p className="text-[12px] font-bold tracking-[0.12em] text-[#51696B]">
                REVIEWER CHOICES · ILLUSTRATIVE
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C4F55] px-4 py-2 text-[14px] font-semibold text-white">
                  <CheckIcon className="size-4" />
                  Approve within limits
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9E5E5] px-4 py-2 text-[14px] font-semibold text-[#0C2E30]">
                  <XIcon className="size-4" />
                  Decline
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9E5E5] px-4 py-2 text-[14px] font-semibold text-[#0C2E30]">
                  <HelpCircleIcon className="size-4" />
                  Ask for clarification
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Human in the loop</Eyebrow>
            <SplitText
              as="h2"
              lines={["Approval is scoped, time-", "bound and revocable"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "A reviewer sees the action, its effect, its target, its risk and when the",
                  "approval expires, all in one place, before deciding. Declining is always as",
                  "easy as approving.",
                ]}
              />
            </p>
          </Reveal>

          <ul className="mt-10 flex flex-col gap-6">
            {POINTS.map(({ icon: Icon, title, body }, i) => (
              <li key={title}>
                <Reveal delay={i * 60} className="flex gap-4">
                  <IconTile className="size-11">
                    <Icon className="size-5" />
                  </IconTile>
                  <div>
                    <h3 className="text-[18px] font-bold leading-[25px] text-[#0C2E30]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-6 text-[#51696B]">
                      <Lines lines={body} />
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
