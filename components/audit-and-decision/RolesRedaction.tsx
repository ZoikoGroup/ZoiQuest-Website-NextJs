import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROLES: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "Tenant auditor",
    description:
      "Scoped records for their own tenant only, with sensitive fields masked.",
    icon: "/images/audit-and-decision/icons/role-1.svg",
  },
  {
    title: "Security responder",
    description: "Integrity failures, quarantines and incident links.",
    icon: "/images/audit-and-decision/icons/role-2.svg",
  },
  {
    title: "Exports",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          A fresh access decision every time, with a field preview, a stated
          purpose and
        </span>
        <br className="hidden xl:inline" /> an expiry.
      </>
    ),
    icon: "/images/audit-and-decision/icons/role-3.svg",
  },
];

/** Section 11 — Roles & redaction (This page explains. Records stay protected.) */
export default function RolesRedaction() {
  return (
    <section className="w-full bg-white py-0">
      <div className={CONTAINER}>
        <div className="rounded-[28px] bg-[#F4F8F8] p-6 sm:p-10 lg:px-[56px] lg:py-[80px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[410px_1fr] lg:gap-10 min-[1400px]:grid-cols-[506px_566px] min-[1400px]:justify-between">
            <Reveal>
              <div className="relative aspect-[506/380] w-full overflow-hidden rounded-[20px]">
                <Image
                  src="/images/audit-and-decision/roles-audit.png"
                  alt="Role-based audit viewer access controls"
                  fill
                  sizes="(min-width: 1400px) 506px, (min-width: 1024px) 410px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="flex flex-col">
                <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                  / Roles &amp; redaction
                </p>

                <SplitText
                  as="h2"
                  lines={["This page explains.", "Records stay protected."]}
                  className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
                />

                <p className="mt-4 text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.01em]">
                  <span className="xl:whitespace-nowrap">
                    Real records would live only in a separate, signed-in
                    viewer, if one is
                  </span>
                  <br className="hidden xl:inline" /> released. Access is
                  checked again on every search, page and export.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  {ROLES.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-[14px] border border-[#E3ECEC] bg-white p-4 min-[1400px]:px-[19px] min-[1400px]:py-[17px]"
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="mt-0.5 size-5 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[15.5px] font-bold leading-[21.86px] text-[#0C2E30] min-[1400px]:text-[16px]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-[19px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2.5 text-[15px] font-bold leading-[20.49px] text-[#51696B]">
                  <Image
                    src="/images/audit-and-decision/icons/lock-sm.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <span>Protected viewer: not yet available</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
