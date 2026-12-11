import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TERMS: { term: string; description: ReactNode; icon: string }[] = [
  {
    term: "Principal",
    description: "An authenticated person or service identity.",
    icon: "/images/tenant-isolation/icons/term-1.svg",
  },
  {
    term: "Organization & tenant",
    description: "The contracted unit that holds members and resources.",
    icon: "/images/tenant-isolation/icons/term-2.svg",
  },
  {
    term: "Workspace",
    description:
      "A scoped area inside a tenant, such as one brand or one client.",
    icon: "/images/tenant-isolation/icons/term-3.svg",
  },
  {
    term: "Membership",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          The link between a principal and an authorized tenant context, which
          can
        </span>
        <br className="hidden xl:inline" /> be switched and revoked.
      </>
    ),
    icon: "/images/tenant-isolation/icons/term-4.svg",
  },
];

/** Section 03 — Tenant hierarchy (The words, defined once) */
export default function TenantHierarchy() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[490px_1fr] xl:grid-cols-[560px_1fr] xl:gap-8 min-[1400px]:grid-cols-[575px_1fr] min-[1400px]:gap-14">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Tenant hierarchy
              </p>

              <SplitText
                as="h2"
                text="The words, defined once"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px] min-[1400px]:tracking-normal">
                <span className="xl:whitespace-nowrap">
                  These terms are product-defined authorization units. The exact
                  hierarchy
                </span>
                <br className="hidden xl:inline" /> is confirmed for each
                reviewed release.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                {TERMS.map((item) => (
                  <div
                    key={item.term}
                    className="flex items-start gap-3 rounded-[14px] border border-[#E3ECEC] bg-white px-4 py-[17px] min-[1400px]:gap-4 min-[1400px]:px-[21px]"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[16px] font-bold leading-[21.86px] text-[#0C2E30]">
                        {item.term}
                      </h3>
                      <p className="mt-1 text-[11.5px] leading-[19px] tracking-[-0.02em] text-[#51696B] min-[1400px]:text-[14px] min-[1400px]:leading-[22px] min-[1400px]:tracking-[-0.015em]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 sm:p-[29px]">
              <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.12em] text-[#51696B]">
                SYNTHETIC EXAMPLE
              </p>

              <div className="mt-3.5 rounded-[18px] border-2 border-[#10535A] p-5">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/images/tenant-isolation/icons/org-a.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <span className="text-[16px] font-bold leading-[21.86px] text-[#10535A]">
                    Tenant A · Example Org
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rounded-[12px] bg-[#E2F7F4] p-[14px]">
                    <p className="text-[14px] font-bold leading-[19.12px] text-[#0C2E30]">
                      Workspace · Brand 1
                    </p>
                    <div className="mt-2 flex items-center gap-1.5 text-[13px] leading-[17.76px] text-[#51696B]">
                      <Image
                        src="/images/tenant-isolation/icons/ws-role-1.svg"
                        alt=""
                        width={14}
                        height={14}
                        unoptimized
                        className="size-3.5 shrink-0"
                      />
                      <span>Analyst · Editor</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[13px] leading-[17.76px] text-[#51696B]">
                      <Image
                        src="/images/tenant-isolation/icons/ws-scope-1.svg"
                        alt=""
                        width={14}
                        height={14}
                        unoptimized
                        className="size-3.5 shrink-0"
                      />
                      <span>Reports, prompts</span>
                    </div>
                  </div>

                  <div className="rounded-[12px] bg-[#E2F7F4] p-[14px]">
                    <p className="text-[14px] font-bold leading-[19.12px] text-[#0C2E30]">
                      Workspace · Brand 2
                    </p>
                    <div className="mt-2 flex items-center gap-1.5 text-[13px] leading-[17.76px] text-[#51696B]">
                      <Image
                        src="/images/tenant-isolation/icons/ws-role-2.svg"
                        alt=""
                        width={14}
                        height={14}
                        unoptimized
                        className="size-3.5 shrink-0"
                      />
                      <span>Viewer</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[13px] leading-[17.76px] text-[#51696B]">
                      <Image
                        src="/images/tenant-isolation/icons/ws-scope-2.svg"
                        alt=""
                        width={14}
                        height={14}
                        unoptimized
                        className="size-3.5 shrink-0"
                      />
                      <span>Exports</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="my-3.5 flex items-center justify-center gap-2.5">
                <Image
                  src="/images/tenant-isolation/icons/boundary-warn.svg"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  className="size-4 shrink-0"
                />
                <span className="text-[13px] font-bold leading-[17.76px] text-[#8A3A12]">
                  No inherited access across this line
                </span>
              </div>

              <div className="flex items-center gap-2.5 rounded-[18px] border-2 border-dashed border-[#9DB5B6] px-5 py-[19px]">
                <Image
                  src="/images/tenant-isolation/icons/org-b.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <span className="text-[16px] font-bold leading-[21.86px] text-[#51696B]">
                  Tenant B · Another Org
                </span>
              </div>

              <p className="mt-3.5 text-[13px] leading-[17.76px] text-[#51696B]">
                Artificial tenants only. No real customer is shown.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
