import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/data-protection/icons/";

const DOMAINS = [
  {
    headerBg: "#0F3E44",
    icon: `${ICON}domain-public.svg`,
    title: "Public information",
    subtitle: "Public-safe facts and approved copy",
    note: "Only redacted, authorized aggregation is published",
  },
  {
    headerBg: "#10535A",
    icon: `${ICON}domain-tenant.svg`,
    title: "Private tenant overlay",
    subtitle: "Restricted, customer-linked data",
    note: "Cross-tenant access denied by default and checked with negative tests",
  },
  {
    headerBg: "#0B6D66",
    icon: `${ICON}domain-zoikovertex.svg`,
    title: "ZoikoVertex",
    subtitle: "Execution, separately authorized",
    note: "No implicit transfer of identity, data or execution rights",
  },
] as const;

const GATE_TERMS = [
  "Purpose",
  "Entitlements",
  "Rights",
  "Consent or authority",
  "Audit",
] as const;

export default function AccessBoundaries() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Access &amp; boundaries
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Three data domains. Movement needs a positive grant."
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[28px] text-[#51696B]">
              Public information, your private tenant data and ZoikoVertex sit
              in separate domains. Nothing crosses between them by default.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DOMAINS.map((domain, i) => (
            <Reveal key={domain.title} delay={0.06 * i}>
              <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white">
                <div
                  className="flex flex-col gap-3.5 p-7 text-white"
                  style={{ backgroundColor: domain.headerBg }}
                >
                  <div className="flex size-11 items-center justify-center rounded-[12px] bg-white/12">
                    <Image
                      src={domain.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                    />
                  </div>
                  <h3 className="text-[19px] font-bold">{domain.title}</h3>
                  <p className="text-[15px] text-[#C9DADB]">
                    {domain.subtitle}
                  </p>
                </div>

                <div className="flex flex-1 items-start gap-3 px-7 py-6">
                  <Image
                    src={`${ICON}domain-note-icon.svg`}
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="mt-0.5 size-[18px] shrink-0"
                  />
                  <p className="text-[15px] leading-[1.55] text-[#0C2E30]">
                    {domain.note}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="mx-auto mt-12 flex max-w-[900px] flex-wrap items-center justify-center gap-3 rounded-[18px] bg-[#E2F7F4] px-7 py-6">
            <span className="text-[16px] font-bold text-[#07282C]">
              Movement gate
            </span>
            <span className="text-[15px] text-[#0C2E30]">=</span>
            {GATE_TERMS.map((term, i) => (
              <div key={term} className="flex items-center gap-3">
                <span className="rounded-full bg-white px-3.5 py-2 text-[14px] font-bold text-[#10535A]">
                  {term}
                </span>
                {i < GATE_TERMS.length - 1 ? (
                  <span className="text-[16px] text-[#0C2E30]">+</span>
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
