import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/data-protection/icons/";

const FAMILIES = [
  {
    icon: `${ICON}family-public-reference.svg`,
    title: "Public or reference",
    text: "Observed or cited only where the rights to access, reuse and display the source are established.",
    note: "Not every public source is free to reuse",
    dark: false,
  },
  {
    icon: `${ICON}family-licensed.svg`,
    title: "Licensed third-party",
    text: "Commercial sources can carry field-level restrictions on use, retention, location and publication.",
    note: "Provider names shown only once approved",
    dark: false,
  },
  {
    icon: `${ICON}family-customer-connected.svg`,
    title: "Customer-connected",
    text: "You may authorize ingestion of scoped data from an integration or file. The grant can be revoked.",
    note: "No specific connector is implied",
    dark: false,
  },
  {
    icon: `${ICON}family-tenant-overlay.svg`,
    title: "Private tenant overlay",
    text: "Records linked to your tenant need scoped principals and separately verified access rules.",
    note: "Details on the Tenant isolation page",
    dark: false,
  },
  {
    icon: `${ICON}family-derived.svg`,
    title: "Derived metrics",
    text: "Outputs may aggregate, classify or infer patterns. Coverage and uncertainty stay attached.",
    note: "Not automatically anonymous",
    dark: false,
  },
  {
    icon: `${ICON}family-account-telemetry.svg`,
    title: "Account, billing & telemetry",
    text: "Account identifiers and operational events, processed only when actually needed and legally authorized.",
    note: "Analytics aren't assumed consent-exempt",
    dark: false,
  },
  {
    icon: `${ICON}family-sensitive.svg`,
    title: "Sensitive or regulated",
    text: "Special categories need an explicit prohibition or a tightly approved exception process.",
    note: "Never accepted automatically",
    dark: false,
  },
  {
    icon: `${ICON}family-restricted.svg`,
    title: "Restricted classes",
    text: "Health data, children's data, payment details and government identifiers are escalated for review, never quietly accepted.",
    note: "How exceptions work",
    href: "#evidence-statements",
    dark: true,
  },
] as const;

export default function DataFamilies() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Data families
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Seven kinds of data, each with its own rules"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[28px] text-[#51696B]">
              Each family is described as it could be handled, not as a deployed
              system. Field-level rights and qualifiers stay attached to each
              one.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FAMILIES.map((item, i) => (
            <Reveal key={item.title} delay={0.04 * i}>
              <article
                className={`flex h-full flex-col justify-between gap-4 rounded-[18px] p-[25px] ${
                  item.dark
                    ? "bg-[#10535A] text-white"
                    : "border border-[#E3ECEC] bg-white text-[#0C2E30]"
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div
                    className={`flex size-12 items-center justify-center rounded-[12px] ${
                      item.dark ? "bg-white/12" : "bg-[#E2F7F4]"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <h3 className="text-[19px] font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p
                    className={`text-[15px] leading-[1.6] ${
                      item.dark ? "text-[#D2E6E6]" : "text-[#51696B]"
                    }`}
                  >
                    {item.text}
                  </p>
                </div>

                {item.dark && "href" in item ? (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 pt-3 text-[15px] font-bold text-[#00C8B8] transition-opacity hover:opacity-85"
                  >
                    <span>{item.note}</span>
                    <Image
                      src={`${ICON}link-arrow-cyan.svg`}
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                    />
                  </Link>
                ) : (
                  <p className="pt-2 text-[13px] font-semibold text-[#0A6B66]">
                    {item.note}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
