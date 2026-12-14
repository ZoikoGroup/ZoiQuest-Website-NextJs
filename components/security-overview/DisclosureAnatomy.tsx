import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/security-overview/icons/";

const DISCLOSURE_FIELDS = [
  { label: "C · SCOPE", value: "ZoiQuest · environment and data class to be confirmed" },
  { label: "C · EXCLUSIONS", value: "[LIST MATERIAL EXCEPTIONS]" },
  { label: "D · REVIEWED AS OF", value: "[REVIEW DATE]" },
  { label: "D · NEXT REVIEW", value: "[NEXT REVIEW DATE]" },
] as const;

const ANATOMY_ITEMS = [
  {
    key: "A",
    title: "Control family",
    text: "The family the claim belongs to, from a stable taxonomy.",
  },
  {
    key: "B",
    title: "Status",
    text: "Its maturity, shown as text. A status is not a certification.",
  },
  {
    key: "C",
    title: "Scope & exclusions",
    text: "The service, environment and data classes it covers. Every claim is bounded.",
  },
  {
    key: "D",
    title: "Review dates",
    text: "When it was last reviewed and when it's due next. Expired claims are withdrawn.",
  },
] as const;

export default function DisclosureAnatomy() {
  return (
    <section
      id="governance"
      className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="max-w-[820px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">/ Governance</p>
          </Reveal>
          <SplitText
            as="h2"
            text="How to read a control disclosure"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
              Each disclosure keeps four things apart: the capability, the
              verification scope, its maturity, and any external assurance.
              Security and legal reviewers sign off separately.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="rounded-[22px] border border-[#E3ECEC] bg-white p-7 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                    <Image
                      src={`${ICON}disclosure-storage.svg`}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold tracking-[0.12em] text-[#51696B]">
                      A · CONTROL FAMILY
                    </div>
                    <h3 className="text-[19px] font-bold text-[#0C2E30]">
                      Data protection · storage
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4D6] px-3 py-1.5 text-[13px] font-bold text-[#7A5A00]">
                  <Image
                    src={`${ICON}status-proposed.svg`}
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                  />
                  <span>B · Proposed</span>
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DISCLOSURE_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-col gap-1.5 rounded-[12px] bg-[#F4F8F8] p-4"
                  >
                    <span className="text-[12px] font-bold text-[#51696B]">
                      {field.label}
                    </span>
                    <span className="text-[15px] font-semibold leading-[1.45] text-[#0C2E30]">
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[13px] text-[#51696B]">
                Specimen only. Owner names and internal evidence IDs are never
                shown publicly.
              </p>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-5">
            <ol className="flex flex-col gap-6">
              {ANATOMY_ITEMS.map((item, i) => (
                <Reveal key={item.key} delay={0.06 * i}>
                  <li className="flex items-start gap-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#10535A] text-[16px] font-bold text-white">
                      {item.key}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[19px] font-bold text-[#0C2E30]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-[#51696B]">
                        {item.text}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
