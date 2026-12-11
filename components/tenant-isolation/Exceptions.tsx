import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const EXCEPTIONS: {
  title: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Collaboration & delegation",
    description: (
      <>
        Intentional sharing, delegated admins and group
        <br className="hidden xl:inline" /> memberships, each scoped to named
        resources
        <br className="hidden xl:inline" /> and ended when the grant expires.
      </>
    ),
    image: "/images/tenant-isolation/exception-1.png",
    icon: "/images/tenant-isolation/icons/exception-1.svg",
  },
  {
    title: "Support access",
    description: (
      <>
        If it&apos;s implemented, it will be exceptional, time-
        <br className="hidden xl:inline" />
        limited and monitored under an explicit process.
        <br className="hidden xl:inline" /> There&apos;s no blanket operator
        visibility, and we don&apos;t
        <br className="hidden xl:inline" /> yet claim that the process exists.
      </>
    ),
    image: "/images/tenant-isolation/exception-2.png",
    icon: "/images/tenant-isolation/icons/exception-2.svg",
  },
  {
    title: "Incidents & migration",
    description: (
      <>
        Investigations, migrations and restores keep the
        <br className="hidden xl:inline" /> logical boundary in place.
        Deprovisioning ends
        <br className="hidden xl:inline" /> memberships, sessions and grants.
      </>
    ),
    image: "/images/tenant-isolation/exception-3.png",
    icon: "/images/tenant-isolation/icons/exception-3.svg",
  },
];

/** Section 09 — Exceptions (When a boundary is crossed on purpose) */
export default function Exceptions() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Exceptions
              </p>

              <SplitText
                as="h2"
                lines={["When a boundary is crossed", "on purpose"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[25px] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px]">
              Legitimate exceptions exist, but none of them gives universal
              <br className="hidden lg:inline" /> access. Each needs a bounded
              grant: recipient, purpose, resource,
              <br className="hidden lg:inline" /> action and time.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-[64px] lg:grid-cols-3">
          {EXCEPTIONS.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <article className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[20px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1280px) 397px, (min-width: 1024px) 31vw, 100vw"
                  className="pointer-events-none object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 25%, rgba(7, 40, 44, 0.95) 68%)",
                  }}
                />

                <div className="relative z-10 p-5 min-[1400px]:p-7">
                  <span className="flex size-11 items-center justify-center rounded-[12px] bg-white/[0.14]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-4 text-[19px] font-bold leading-[25.95px] text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[11.5px] leading-[19px] tracking-[-0.02em] text-[#D2E6E6] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.015em]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
