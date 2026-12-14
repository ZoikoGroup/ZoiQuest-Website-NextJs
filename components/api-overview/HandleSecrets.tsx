import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RULES = [
  {
    title: "Never paste tokens",
    description:
      "Don’t put tokens, secrets or private headers in tickets, chats or screenshots.",
    icon: "/images/api-overview/icons/secret-1.svg",
  },
  {
    title: "Never send full bodies",
    description:
      "Share a request ID with support — not a complete request or payload.",
    icon: "/images/api-overview/icons/secret-2.svg",
  },
  {
    title: "Never log credentials",
    description: "Keep tokens out of logs, URLs and analytics events.",
    icon: "/images/api-overview/icons/secret-3.svg",
  },
  {
    title: "Never cross the boundary",
    description:
      "Don’t reuse a ZoiQuest token or scope against ZoikoVertex, or vice versa.",
    icon: "/images/api-overview/icons/secret-4.svg",
  },
];

/** Section 09 — Handle secrets with care (What never to do) */
export default function HandleSecrets() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Handle secrets with care</span>
            </p>

            <SplitText
              as="h2"
              text="What never to do"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Most API incidents are leaks, not breaches. These rules keep
              credentials and private
              <br className="hidden md:inline" /> data where they belong.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-[64px]">
          {RULES.map((rule, index) => (
            <Reveal key={rule.title} delay={index * 60}>
              <div className="flex h-full items-center gap-[15px] rounded-[16px] border border-[#EFD9D7] bg-[#FDF6F5] p-[23px]">
                <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#FBE7E5]">
                  <Image
                    src={rule.icon}
                    alt=""
                    width={17}
                    height={17}
                    unoptimized
                    className="size-[17px]"
                  />
                </span>
                <div>
                  <h3 className="text-[16px] font-bold leading-[17.28px] tracking-[-0.018em] text-[#7D3B37]">
                    {rule.title}
                  </h3>
                  <p className="mt-[5px] text-[14px] leading-[21px] text-[#9A6360]">
                    {rule.description}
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
