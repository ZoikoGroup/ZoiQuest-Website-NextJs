import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SCOPES: {
  scope: string;
  icon: string;
  actor: ReactNode;
  boundary: ReactNode;
  evidence: ReactNode;
  exceptions: ReactNode;
  altBg: boolean;
}[] = [
  {
    scope: "Private",
    icon: "/images/tenant-isolation/icons/scope-1.svg",
    actor: (
      <>
        Members of the owner tenant
        <br className="hidden xl:inline" /> with a matching role
      </>
    ),
    boundary: "One tenant or workspace",
    evidence: "Negative cross-tenant tests",
    exceptions: (
      <>
        Documented support
        <br className="hidden xl:inline" /> access only
      </>
    ),
    altBg: false,
  },
  {
    scope: "Expressly shared",
    icon: "/images/tenant-isolation/icons/scope-2.svg",
    actor: "Named recipients of a grant",
    boundary: (
      <>
        Resource, action and time
        <br className="hidden xl:inline" /> named in the grant
      </>
    ),
    evidence: (
      <>
        Grant record and expiry
        <br className="hidden xl:inline" /> checks
      </>
    ),
    exceptions: (
      <>
        Revoked when the grant
        <br className="hidden xl:inline" /> ends
      </>
    ),
    altBg: true,
  },
  {
    scope: "Public-safe",
    icon: "/images/tenant-isolation/icons/scope-3.svg",
    actor: "Any permitted context",
    boundary: (
      <>
        Designated reference
        <br className="hidden xl:inline" /> content only
      </>
    ),
    evidence: (
      <>
        Redaction and projection
        <br className="hidden xl:inline" /> review
      </>
    ),
    exceptions: "No customer data, ever",
    altBg: false,
  },
  {
    scope: "Partner cross-product",
    icon: "/images/tenant-isolation/icons/scope-4.svg",
    actor: (
      <>
        ZoikoVertex identity with a
        <br className="hidden xl:inline" /> separate grant
      </>
    ),
    boundary: (
      <>
        The handoff named in the
        <br className="hidden xl:inline" /> grant
      </>
    ),
    evidence: (
      <>
        Consent, grant and audit
        <br className="hidden xl:inline" /> record
      </>
    ),
    exceptions: (
      <>
        Human approval for
        <br className="hidden xl:inline" /> execution
      </>
    ),
    altBg: true,
  },
];

/** Section 08 — Resource scoping (Who can act on what) */
export default function ResourceScoping() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="max-w-[920px]">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Resource scoping
            </p>

            <SplitText
              as="h2"
              text="Who can act on what"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 text-[15px] leading-[25px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[17px] min-[1400px]:leading-[28px] min-[1400px]:tracking-[-0.005em]">
              <span className="lg:whitespace-nowrap">
                Every resource falls into one of four scopes. Each scope names
                who may act, the evidence it needs and
              </span>
              <br className="hidden lg:inline" /> its exceptions.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-x-auto rounded-[20px] border border-[#E3ECEC] bg-white lg:mt-[64px]">
            <table className="w-full min-w-[960px] border-collapse text-left lg:min-w-0">
              <thead>
                <tr className="bg-[#07282C] text-[13px] font-bold leading-[20px] text-white min-[1400px]:text-[14px] min-[1400px]:leading-[21.7px]">
                  <th className="px-4 py-4 min-[1400px]:w-[248px] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                    Scope
                  </th>
                  <th className="px-4 py-4 min-[1400px]:w-[272px] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                    Allowed actor
                  </th>
                  <th className="px-4 py-4 min-[1400px]:w-[248px] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                    Boundary
                  </th>
                  <th className="px-4 py-4 min-[1400px]:w-[248px] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                    Evidence needed
                  </th>
                  <th className="px-4 py-4 min-[1400px]:w-[223px] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                    Exceptions
                  </th>
                </tr>
              </thead>

              <tbody className="text-[12.5px] leading-[19.5px] tracking-[-0.01em] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px] min-[1400px]:tracking-normal">
                {SCOPES.map((row, idx) => {
                  const isLast = idx === SCOPES.length - 1;
                  const borderClass = isLast
                    ? ""
                    : "border-b border-[#E3ECEC]";
                  const bgClass = row.altBg ? "bg-[#FBFDFD]" : "bg-white";

                  return (
                    <tr key={row.scope} className={`${bgClass} ${borderClass}`}>
                      <td className="px-4 py-4 font-bold text-[#0C2E30] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                        <div className="flex items-center gap-2.5">
                          <Image
                            src={row.icon}
                            alt=""
                            width={18}
                            height={18}
                            unoptimized
                            className="size-[18px] shrink-0"
                          />
                          <span>{row.scope}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-[#51696B] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                        {row.actor}
                      </td>
                      <td className="px-4 py-4 text-[#51696B] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                        {row.boundary}
                      </td>
                      <td className="px-4 py-4 text-[#51696B] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                        {row.evidence}
                      </td>
                      <td className="px-4 py-4 text-[#51696B] min-[1400px]:px-[22px] min-[1400px]:py-[18px]">
                        {row.exceptions}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
