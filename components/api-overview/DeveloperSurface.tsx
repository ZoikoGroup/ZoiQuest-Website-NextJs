import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SURFACES = [
  {
    title: "Integration Catalog",
    description: "Approved integrations and how they connect.",
    href: "/integrations",
    icon: "/images/api-overview/icons/surface-1.svg",
  },
  {
    title: "Webhooks",
    description: "Event delivery, verification and retries.",
    href: "/developers/webhooks",
    icon: "/images/api-overview/icons/surface-2.svg",
  },
  {
    title: "MCP & SDKs",
    description: "Model context tools and language SDKs.",
    href: "/developers/mcp",
    icon: "/images/api-overview/icons/surface-3.svg",
  },
];

/** Section 12 — Where to go next (The rest of the developer surface) */
export default function DeveloperSurface() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Where to go next</span>
            </p>

            <SplitText
              as="h2"
              text="The rest of the developer surface"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />

            <p className="mt-[15px] max-w-[798px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Each is a separate, approval-gated area — linked here for
              orientation, not as proof it
              <br className="hidden md:inline" /> is live.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-[18px] lg:mt-[64px] lg:grid-cols-3">
          {SURFACES.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <Link
                href={item.href}
                className="group flex h-full flex-col justify-between rounded-[16px] border border-[#DCE8E8] bg-white p-[27px] transition-colors hover:border-[#00C8B8]"
              >
                <div>
                  <span className="flex size-[44px] items-center justify-center rounded-[12px] bg-[#10535A]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={17}
                      height={17}
                      unoptimized
                      className="size-[17px]"
                    />
                  </span>

                  <div className="mt-[17px] flex items-center gap-2">
                    <h3 className="text-[18px] font-bold leading-[19.44px] tracking-[-0.018em] text-[#0C2E30]">
                      {item.title}
                    </h3>
                    <Image
                      src="/images/api-overview/icons/card-arrow.svg"
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </div>

                  <p className="mt-[7px] text-[14.5px] leading-[22.48px] text-[#284648]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-5 font-mono text-[12.5px] leading-[20px] text-[#0A6B66]">
                  {item.href}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
