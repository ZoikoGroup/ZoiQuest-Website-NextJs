import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ACTIONS: {
  title: string;
  description: ReactNode;
  cta: string;
  href: string;
  image: string;
  icon: string;
}[] = [
  {
    title: "Read notices",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          How we describe the processing of
        </span>
        <br className="hidden lg:inline" /> personal data.
      </>
    ),
    cta: "View notices",
    href: "#notice-directory",
    image: "/images/privacy-center/quick-1.png",
    icon: "/images/privacy-center/icons/quick-1.svg",
  },
  {
    title: "Make a request",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Access, correct, delete or export
        </span>
        <br className="hidden lg:inline" /> your personal data.
      </>
    ),
    cta: "See how it works",
    href: "#request-form",
    image: "/images/privacy-center/quick-2.png",
    icon: "/images/privacy-center/icons/quick-2.svg",
  },
  {
    title: "Manage choices",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Marketing and optional analytics,
        </span>
        <br className="hidden lg:inline" /> wherever real controls exist.
      </>
    ),
    cta: "Check availability",
    href: "#privacy-choices",
    image: "/images/privacy-center/quick-3.png",
    icon: "/images/privacy-center/icons/quick-3.svg",
  },
  {
    title: "Contact privacy",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Questions for the privacy team, or
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          for whoever holds the role of
        </span>
        <br className="hidden lg:inline" /> controller.
      </>
    ),
    cta: "Contact details",
    href: "#contact-controller",
    image: "/images/privacy-center/quick-4.png",
    icon: "/images/privacy-center/icons/quick-4.svg",
  },
];

/** Section 02 — What you can do here (Start with what you need) */
export default function QuickActions() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / What you can do here
              </p>

              <SplitText
                as="h2"
                text="Start with what you need"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[38px] xl:leading-[44px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[13px] leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.015em]">
              <span className="lg:whitespace-nowrap">
                Four routes, each stating up front whether it&apos;s available,
                so you never
              </span>
              <br className="hidden lg:inline" /> land on a dead end.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 min-[1400px]:gap-5">
          {ACTIONS.map((item, index) => (
            <Reveal key={item.title} delay={index * 55}>
              <Link
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-colors hover:border-[#00C8B8]"
              >
                <div className="relative aspect-[293/220] w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1400px) 295px, (min-width: 1024px) 23vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 min-[1400px]:p-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px] shrink-0"
                      />
                      <h3 className="text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="mt-3.5 text-[11px] leading-[18px] tracking-[-0.018em] text-[#51696B] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.015em]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-[15px] font-bold leading-[20px] text-[#0A6B66] min-[1400px]:text-[16px] min-[1400px]:leading-[21.86px]">
                    <span>{item.cta}</span>
                    <Image
                      src="/images/privacy-center/icons/card-arrow.svg"
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
