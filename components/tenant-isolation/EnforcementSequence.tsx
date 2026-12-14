import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SEQUENCE: {
  step: string;
  title: ReactNode;
  description: ReactNode;
  icon: string;
  highlighted?: boolean;
}[] = [
  {
    step: "01",
    title: (
      <>
        Authenticated
        <br />
        actor
      </>
    ),
    description: "Who is asking?",
    icon: "/images/tenant-isolation/icons/step-1.svg",
  },
  {
    step: "02",
    title: "Active tenant",
    description: (
      <>
        Which tenant
        <br className="hidden lg:inline" /> context, checked on
        <br className="hidden lg:inline" /> the server?
      </>
    ),
    icon: "/images/tenant-isolation/icons/step-2.svg",
  },
  {
    step: "03",
    title: "Resource owner",
    description: (
      <>
        Which tenant owns
        <br className="hidden lg:inline" /> this record?
      </>
    ),
    icon: "/images/tenant-isolation/icons/step-3.svg",
  },
  {
    step: "04",
    title: "Permission",
    description: (
      <>
        Does the role allow
        <br className="hidden lg:inline" /> this action?
      </>
    ),
    icon: "/images/tenant-isolation/icons/step-4.svg",
  },
  {
    step: "05",
    title: "Context limits",
    description: (
      <>
        Time, grant or
        <br className="hidden lg:inline" /> purpose limits?
      </>
    ),
    icon: "/images/tenant-isolation/icons/step-5.svg",
  },
  {
    step: "06",
    title: "Allow or deny",
    description: (
      <>
        Any missing answer
        <br className="hidden lg:inline" /> means deny.
      </>
    ),
    icon: "/images/tenant-isolation/icons/step-6.svg",
    highlighted: true,
  },
];

/** Section 05 — Enforcement sequence (Deny by default, check at every request) */
export default function EnforcementSequence() {
  return (
    <section
      id="enforcement-sequence"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Enforcement sequence
              </p>

              <SplitText
                as="h2"
                lines={["Deny by default, check at", "every request"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[25px] text-[#B7CCCD] min-[1400px]:text-[17px] min-[1400px]:leading-[28px]">
              This illustrative decision runs on the server, before any data is
              <br className="hidden lg:inline" /> touched. It isn&apos;t evidence
              of ZoiQuest&apos;s code.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-6">
          {SEQUENCE.map((item, index) => (
            <Reveal key={item.step} delay={index * 50}>
              <li
                className={`flex min-h-[208px] flex-col rounded-[16px] border p-4 xl:p-4 min-[1400px]:p-[22px] ${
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
                  className={`mt-3 text-[12px] leading-[18.5px] tracking-[-0.015em] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.015em] ${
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
