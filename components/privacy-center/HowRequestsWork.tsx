import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PHASES: {
  step: string;
  title: string;
  description: ReactNode;
  icon: string;
  highlighted?: boolean;
}[] = [
  {
    step: "01",
    title: "Receipt",
    description: (
      <>
        <span className="lg:whitespace-nowrap">We confirm we&apos;ve</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">received it through</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">your chosen secure</span>
        <br className="hidden lg:inline" /> route.
      </>
    ),
    icon: "/images/privacy-center/icons/step-1.svg",
  },
  {
    step: "02",
    title: "Identity check",
    description: (
      <>
        <span className="lg:whitespace-nowrap">A proportionate</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">check before we</span>
        <br className="hidden lg:inline" /> share anything.
      </>
    ),
    icon: "/images/privacy-center/icons/step-2.svg",
  },
  {
    step: "03",
    title: "Review",
    description: (
      <>
        <span className="lg:whitespace-nowrap">We check eligibility,</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">scope and any lawful</span>
        <br className="hidden lg:inline" /> exceptions.
      </>
    ),
    icon: "/images/privacy-center/icons/step-3.svg",
  },
  {
    step: "04",
    title: "Decision",
    description: (
      <>
        <span className="lg:whitespace-nowrap">We grant the request</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">in full or in part, or</span>
        <br className="hidden lg:inline" /> explain why we can&apos;t.
      </>
    ),
    icon: "/images/privacy-center/icons/step-4.svg",
  },
  {
    step: "05",
    title: "Secure reply",
    description: (
      <>
        <span className="lg:whitespace-nowrap">Delivered through</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">protected, expiring</span>
        <br className="hidden lg:inline" /> access.
      </>
    ),
    icon: "/images/privacy-center/icons/step-5.svg",
  },
  {
    step: "06",
    title: "Escalation",
    description: (
      <>
        <span className="lg:whitespace-nowrap">How to appeal, or</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">complain to a</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">regulator where your</span>
        <br className="hidden lg:inline" /> region allows it.
      </>
    ),
    icon: "/images/privacy-center/icons/step-6.svg",
    highlighted: true,
  },
];

/** Section 05 — How requests work (From receipt to secure reply) */
export default function HowRequestsWork() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[590px] min-[1400px]:max-w-[660px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / How requests work
              </p>

              <SplitText
                as="h2"
                text="From receipt to secure reply"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl xl:text-[38px] xl:leading-[44px] min-[1400px]:text-[46px] min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#B7CCCD] min-[1400px]:text-[16px] min-[1400px]:leading-[28px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                Each request moves through the same phases. How long it takes
              </span>
              <br className="hidden lg:inline" />{" "}
              <span className="lg:whitespace-nowrap">
                depends on the request and the law that applies, so we
                don&apos;t
              </span>
              <br className="hidden lg:inline" /> promise one fixed deadline.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-6">
          {PHASES.map((item, index) => (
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
