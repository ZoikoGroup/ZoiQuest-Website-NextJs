import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TIMELINE = [
  {
    title: "Received",
    detail: "[TIMESTAMP] · Confirmation sent",
    icon: "/images/privacy-center/icons/timeline-1.svg",
    state: "done" as const,
  },
  {
    title: "Identity verified",
    detail: "[TIMESTAMP]",
    icon: "/images/privacy-center/icons/timeline-2.svg",
    state: "done" as const,
  },
  {
    title: "In review",
    detail: "Next action: our team",
    icon: "/images/privacy-center/icons/timeline-3.svg",
    state: "active" as const,
  },
  {
    title: "Response ready",
    detail: "Secure, expiring access",
    icon: null,
    state: "pending" as const,
  },
];

/** Section 08 — Track a request (Case status, only after you prove it's yours) */
export default function TrackCase() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[500px_1fr] xl:grid-cols-[520px_512px] xl:justify-between min-[1400px]:grid-cols-[628px_548px]">
          <Reveal>
            <div className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-[33px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.12em] text-[#51696B]">
                  CASE TIMELINE · SPECIMEN
                </p>

                <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[#BFDCD9] px-3 text-[12px] font-bold leading-[16.39px] text-[#0A6B66]">
                  <Image
                    src="/images/privacy-center/icons/lock-sm.svg"
                    alt=""
                    width={12}
                    height={12}
                    unoptimized
                    className="size-3"
                  />
                  <span>Sign-in required</span>
                </span>
              </div>

              <ol className="mt-5 flex flex-col">
                {TIMELINE.map((step, idx) => {
                  const isLast = idx === TIMELINE.length - 1;
                  return (
                    <li key={step.title} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        {step.state === "done" && step.icon && (
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#10535A]">
                            <Image
                              src={step.icon}
                              alt=""
                              width={16}
                              height={16}
                              unoptimized
                              className="size-4"
                            />
                          </span>
                        )}
                        {step.state === "active" && step.icon && (
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-[#00C8B8] bg-[#E2F7F4]">
                            <Image
                              src={step.icon}
                              alt=""
                              width={16}
                              height={16}
                              unoptimized
                              className="size-4"
                            />
                          </span>
                        )}
                        {step.state === "pending" && (
                          <span className="size-8 shrink-0 rounded-full border-2 border-dashed border-[#9DB5B6]" />
                        )}
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="my-1 w-[2px] flex-1 bg-[#E3ECEC]"
                          />
                        )}
                      </div>

                      <div className={isLast ? "" : "pb-5"}>
                        <p
                          className={`text-[16px] font-bold leading-[21.86px] ${
                            step.state === "pending"
                              ? "text-[#51696B]"
                              : "text-[#0C2E30]"
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-[14px] leading-[19.12px] text-[#51696B]">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <p className="mt-4 text-[13px] leading-[17.76px] text-[#51696B]">
                Specimen only. No real case, email address or reference is
                shown.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Track a request
              </p>

              <SplitText
                as="h2"
                lines={["Case status, only after", "you prove it's yours"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[14px] leading-[24px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16px] min-[1400px]:leading-[28px] min-[1400px]:tracking-[-0.01em]">
                <span className="lg:whitespace-nowrap">
                  Nobody can look up a case without signing in. Case IDs and
                  email
                </span>
                <br className="hidden lg:inline" />{" "}
                <span className="lg:whitespace-nowrap">
                  addresses never appear in public links. Authenticated tracking
                  will
                </span>
                <br className="hidden lg:inline" /> appear here once it&apos;s
                built.
              </p>

              <div className="mt-6 flex items-center gap-2.5 text-[15px] font-bold leading-[20.49px] text-[#51696B]">
                <Image
                  src="/images/privacy-center/icons/track-lock.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <span>Case tracking: not yet available</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
