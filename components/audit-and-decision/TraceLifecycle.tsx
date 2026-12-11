import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TRACE_STEPS: {
  step: string;
  title: string;
  description: ReactNode;
  icon: string;
  highlighted?: boolean;
}[] = [
  {
    step: "01",
    title: "Request",
    description: (
      <>
        <span className="lg:whitespace-nowrap">Someone or</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">something asks for</span>
        <br className="hidden lg:inline" /> an action.
      </>
    ),
    icon: "/images/audit-and-decision/icons/trace-1.svg",
  },
  {
    step: "02",
    title: "Evaluation",
    description: (
      <>
        <span className="lg:whitespace-nowrap">Policy checks the</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">request against a rule</span>
        <br className="hidden lg:inline" /> version.
      </>
    ),
    icon: "/images/audit-and-decision/icons/trace-2.svg",
  },
  {
    step: "03",
    title: "Decision",
    description: (
      <>
        <span className="lg:whitespace-nowrap">Allow, deny or review</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">is recorded with a</span>
        <br className="hidden lg:inline" /> reason category.
      </>
    ),
    icon: "/images/audit-and-decision/icons/trace-3.svg",
  },
  {
    step: "04",
    title: "Attempt",
    description: (
      <>
        <span className="lg:whitespace-nowrap">If allowed, a try is</span>
        <br className="hidden lg:inline" /> observed, or isn&apos;t.
      </>
    ),
    icon: "/images/audit-and-decision/icons/trace-4.svg",
  },
  {
    step: "05",
    title: "Outcome",
    description: (
      <>
        <span className="lg:whitespace-nowrap">Confirmed, failed or</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">uncertain, never</span>
        <br className="hidden lg:inline" /> assumed.
      </>
    ),
    icon: "/images/audit-and-decision/icons/trace-5.svg",
  },
  {
    step: "06",
    title: "Evidence",
    description: (
      <>
        <span className="lg:whitespace-nowrap">The named source</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">behind each fact,</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">with its verification</span>
        <br className="hidden lg:inline" /> state.
      </>
    ),
    icon: "/images/audit-and-decision/icons/trace-6.svg",
    highlighted: true,
  },
];

/** Section 05 — Trace lifecycle (From request to evidence, step by step) */
export default function TraceLifecycle() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Trace lifecycle
              </p>

              <SplitText
                as="h2"
                lines={["From request to evidence,", "step by step"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#B7CCCD] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                Each step is linked by references to the steps before it, not
                just by
              </span>
              <br className="hidden lg:inline" /> timestamps, so the chain can
              be followed even when clocks differ.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-6">
          {TRACE_STEPS.map((item, index) => (
            <Reveal key={item.step} delay={index * 50}>
              <li
                className={`flex min-h-[230px] flex-col rounded-[16px] border p-4 xl:p-4 min-[1400px]:p-[22px] ${
                  item.highlighted
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-[10px] ${
                      item.highlighted ? "bg-white/[0.14]" : "bg-[#1B4A4F]"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5"
                    />
                  </span>

                  <span
                    className={`text-[13px] leading-[17.76px] ${
                      item.highlighted ? "text-[#B7E4DF]" : "text-[#7FA3A5]"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-3.5 text-[17px] font-bold leading-[23px] text-white min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                  {item.title}
                </h3>

                <p
                  className={`mt-3 text-[11px] leading-[18px] tracking-[-0.015em] min-[1400px]:text-[13px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em] ${
                    item.highlighted ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                  }`}
                >
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
