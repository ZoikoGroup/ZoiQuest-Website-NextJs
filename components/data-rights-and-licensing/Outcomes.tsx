import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const OUTCOMES: {
  title: string;
  description: ReactNode;
  icon: string;
  highlighted?: boolean;
}[] = [
  {
    title: "Allow",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A verified grant covers this
        </span>
        <br className="hidden lg:inline" /> exact use.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/out-allow.svg",
  },
  {
    title: "Restrict",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Allowed with conditions,
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">such as attribution or no</span>
        <br className="hidden lg:inline" /> redistribution.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/out-restrict.svg",
  },
  {
    title: "Review",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A qualified reviewer has to
        </span>
        <br className="hidden lg:inline" /> decide first.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/out-review.svg",
  },
  {
    title: "Deny",
    description: (
      <>
        <span className="lg:whitespace-nowrap">The grant excludes this</span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">use, or it has expired or</span>
        <br className="hidden lg:inline" /> been revoked.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/out-deny.svg",
  },
  {
    title: "Unknown",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          The facts are missing, so
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          it&apos;s treated as not permitted
        </span>
        <br className="hidden lg:inline" /> until reviewed.
      </>
    ),
    icon: "/images/data-rights-and-licensing/icons/out-unknown.svg",
    highlighted: true,
  },
];

/** Section 05 — Permission outcomes (Five possible answers, and "unknown" is one of them) */
export default function Outcomes() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Permission outcomes
              </p>

              <SplitText
                as="h2"
                lines={[
                  "Five possible answers, and",
                  '"unknown" is one of them',
                ]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13px] leading-[22px] tracking-[-0.015em] text-[#B7CCCD] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                Each outcome is decided for one specific source, purpose,
                territory
              </span>
              <br className="hidden lg:inline" />{" "}
              <span className="lg:whitespace-nowrap">
                and recipient. A badge in the interface or a past approval never
              </span>
              <br className="hidden lg:inline" /> overrides policy on the
              server.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-5">
          {OUTCOMES.map((card, index) => (
            <Reveal key={card.title} delay={index * 55}>
              <div
                className={`flex min-h-[152px] flex-col rounded-[16px] border p-4 min-[1400px]:px-[23px] min-[1400px]:py-[23px] ${
                  card.highlighted
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5 shrink-0"
                  />
                  <h3 className="text-[18px] font-bold leading-[24px] text-white min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                    {card.title}
                  </h3>
                </div>

                <p
                  className={`mt-2.5 text-[11px] leading-[18.5px] tracking-[-0.015em] min-[1400px]:text-[12.5px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em] ${
                    card.highlighted ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                  }`}
                >
                  {card.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
