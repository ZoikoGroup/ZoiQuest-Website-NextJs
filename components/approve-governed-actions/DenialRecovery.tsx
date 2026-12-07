import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DENIALS = [
  {
    title: "Stale evidence",
    description:
      "The data behind the request is older than the policy allows.",
    recovery: "Refresh the evidence and submit again.",
  },
  {
    title: "Insufficient rights",
    description: "A source or destination right is missing.",
    recovery: "Ask the rights owner, or choose a different scope.",
  },
  {
    title: "No reviewer available",
    description: "No eligible, independent person can decide.",
    recovery: "Ask an owner to delegate a reviewer.",
  },
  {
    title: "Policy changed",
    description: "The rules were updated after the request.",
    recovery: "Request is re-evaluated under the current policy.",
  },
  {
    title: "Approval revoked",
    description: "A permission was withdrawn before the action ran.",
    recovery: "Nothing runs. Start a new request if still needed.",
  },
];

/** Section 07 — DENIAL (When the answer is no, it says why) */
export default function DenialRecovery() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Denial &amp; recovery
              </p>
              <SplitText
                as="h2"
                lines={["When the answer is no, it", "says why"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Five common reasons an action doesn’t proceed. Each is
                <br className="hidden min-[1400px]:inline" /> explicit about
                non-execution and what to do next.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative mt-12 aspect-[1240/392] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] lg:mt-16">
            <Image
              src="/images/approve-governed-actions/denial-writing-notes.png"
              alt="Hands writing notes beside a laptop"
              fill
              sizes="(min-width: 1440px) 1240px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col gap-3">
          {DENIALS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 65}>
              <div className="grid grid-cols-1 items-center gap-4 rounded-[20px] border border-[#DCE8E8] bg-white px-7 py-[23px] lg:grid-cols-[1fr_48px_565px] lg:gap-5">
                <div className="flex flex-col items-start">
                  <span className="inline-flex h-[25px] items-center gap-1.5 rounded-[6px] bg-[#FBE9EA] px-[9px] text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.04em] text-[#8C2A33]">
                    <Image
                      src="/images/approve-governed-actions/icons/denial-not-executed.svg"
                      alt=""
                      width={14}
                      height={14}
                      unoptimized
                      className="size-[14px]"
                    />
                    <span>Not executed</span>
                  </span>

                  <h3 className="mt-1.5 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-6 text-[#4A5F62]">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-center">
                  <Image
                    src="/images/approve-governed-actions/icons/denial-arrow.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] rotate-90 lg:rotate-0"
                  />
                </div>

                <div className="flex min-h-[70px] flex-col justify-center rounded-[14px] bg-[#E0F4F1] px-[18px] py-3.5">
                  <p className="text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-[#10535A]">
                    Recovery
                  </p>
                  <p className="mt-1 text-[15px] leading-[22.5px] text-[#07282C]">
                    {item.recovery}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
