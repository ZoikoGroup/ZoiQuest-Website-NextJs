import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/data-protection/icons/";

const SPECIMEN_FIELDS = [
  { label: "PURPOSE", value: "[STATED PURPOSE]" },
  { label: "EVIDENCE", value: "Not yet reviewed" },
  { label: "EXCEPTIONS", value: "[LIST EXCEPTIONS]" },
  { label: "REVIEWED · NEXT", value: "[DATE] · [DATE]" },
] as const;

const LEGEND = [
  {
    icon: `${ICON}legend-proposed.svg`,
    title: "Proposed",
    text: "Design intent only",
  },
  {
    icon: `${ICON}legend-scoped.svg`,
    title: "Scoped",
    text: "Boundaries defined",
  },
  {
    icon: `${ICON}legend-reviewed.svg`,
    title: "Reviewed",
    text: "Owner has checked it",
  },
  {
    icon: `${ICON}legend-evidenced.svg`,
    title: "Evidenced",
    text: "Signed and in scope",
  },
  {
    icon: `${ICON}legend-expired.svg`,
    title: "Expired",
    text: "Withdrawn and corrected",
  },
  {
    icon: `${ICON}legend-withheld.svg`,
    title: "Withheld",
    text: "Restricted evidence",
  },
] as const;

export default function EvidenceStatements() {
  return (
    <section
      id="evidence-statements"
      className="w-full bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="max-w-[820px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Controls &amp; evidence
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Every data statement carries its proof status"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#51696B]">
              Each disclosure ties one data class to its evidence, exceptions
              and review dates. Only public-safe claims are shown.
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
                      src={`${ICON}statement-customer-records.svg`}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold tracking-[0.12em] text-[#51696B]">
                      DATA CLASS
                    </div>
                    <h3 className="text-[19px] font-bold text-[#0C2E30]">
                      Customer-connected records
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4D6] px-3 py-1.5 text-[13px] font-bold text-[#7A5A00]">
                  <Image
                    src={`${ICON}status-dot-proposed.svg`}
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                  />
                  <span>Proposed</span>
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SPECIMEN_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-col gap-1.5 rounded-[12px] bg-[#F4F8F8] p-4"
                  >
                    <span className="text-[12px] font-bold text-[#51696B]">
                      {field.label}
                    </span>
                    <span className="text-[15px] font-semibold text-[#0C2E30]">
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[13px] text-[#51696B]">
                Specimen card. It shows no real customer, connector or supplier.
              </p>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {LEGEND.map((item, i) => (
                <Reveal key={item.title} delay={0.04 * i}>
                  <div className="flex items-start gap-3 rounded-[14px] border border-[#E3ECEC] bg-white p-[17px]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold text-[#0C2E30]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[14px] leading-[1.5] text-[#51696B]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
