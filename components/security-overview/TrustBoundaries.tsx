import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/security-overview/icons/";

const BOUNDARIES = [
  {
    icon: `${ICON}boundary-public.svg`,
    eyebrow: "PUBLIC",
    title: "Public website",
    text: "Approved security content and safe diagrams only.",
    rule: "No private security artifacts",
    dark: false,
  },
  {
    icon: `${ICON}boundary-tenant.svg`,
    eyebrow: "TENANT",
    title: "Your workspace",
    text: "Organization, tenant and workspace object permissions.",
    rule: "Never trusts client-side labels",
    dark: false,
  },
  {
    icon: `${ICON}boundary-restricted.svg`,
    eyebrow: "RESTRICTED",
    title: "Restricted evidence",
    text: "Audit reports, architecture detail and incident records, shared only with entitled reviewers.",
    rule: "Never indexed or publicly cached",
    dark: false,
  },
  {
    icon: `${ICON}boundary-zoikovertex.svg`,
    eyebrow: "SEPARATE PRODUCT",
    title: "ZoikoVertex",
    text: "Separate identity, grants and human approval policy.",
    rule: "No inherited publishing permissions",
    dark: true,
  },
] as const;

export default function TrustBoundaries() {
  return (
    <section id="boundaries" className="w-full bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Tenant isolation &amp; trust boundaries
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Four boundaries, kept apart"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-[740px] text-[17px] leading-[28px] text-[#51696B]">
              The public website, your workspace, restricted evidence and
              ZoikoVertex each sit behind their own boundary. One
              customer&apos;s workspace should never imply access to
              another&apos;s.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BOUNDARIES.map((b, i) => (
            <Reveal key={b.title} delay={0.06 * i}>
              <article
                className={`flex h-full flex-col justify-between gap-4 rounded-[18px] p-[25px] ${
                  b.dark
                    ? "bg-[#10535A] text-white"
                    : "border border-[#E3ECEC] bg-white text-[#0C2E30]"
                }`}
              >
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex size-11 items-center justify-center rounded-[12px] ${
                        b.dark ? "bg-white/12" : "bg-[#E2F7F4]"
                      }`}
                    >
                      <Image
                        src={b.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                      />
                    </div>
                    <span
                      className={`text-[12px] font-bold tracking-[0.1em] ${
                        b.dark ? "text-[#B7E4DF]" : "text-[#51696B]"
                      }`}
                    >
                      {b.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-[19px] font-bold">{b.title}</h3>
                  <p
                    className={`text-[15px] leading-[1.55] ${
                      b.dark ? "text-[#D2E6E6]" : "text-[#51696B]"
                    }`}
                  >
                    {b.text}
                  </p>
                </div>

                <div
                  className={`mt-4 border-t border-dashed pt-3 text-[13px] font-semibold ${
                    b.dark
                      ? "border-white/25 text-[#00C8B8]"
                      : "border-[#D3E0E0] text-[#0A6B66]"
                  }`}
                >
                  {b.rule}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
