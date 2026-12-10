import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/data-protection/icons/";

const INPUTS = [
  { icon: `${ICON}lineage-public.svg`, label: "Public observation" },
  { icon: `${ICON}lineage-licensed.svg`, label: "Licensed field" },
  { icon: `${ICON}lineage-connected.svg`, label: "Connected record" },
] as const;

const CAVEAT_CHIPS = [
  "Coverage: partial",
  "Source limits apply",
  "Re-identification reviewed",
] as const;

export default function DerivedIntelligence() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Derived intelligence
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Aggregated isn't automatically anonymous"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-[700px] text-[17px] leading-[28px] text-[#51696B]">
              An aggregated metric can still carry source restrictions or
              re-identification risk, so its lineage and caveats travel with it.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-stretch justify-center gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-col gap-3 rounded-[18px] border border-[#E3ECEC] bg-white p-[25px] lg:w-[318px]">
              <span className="text-[12px] font-bold tracking-[0.1em] text-[#51696B]">
                INPUT EVIDENCE
              </span>
              <div className="flex flex-col gap-2">
                {INPUTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 rounded-[10px] bg-[#F4F8F8] px-3 py-2.5 text-[14px] text-[#0C2E30]"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                    />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center py-1 lg:px-1">
              <Image
                src={`${ICON}lineage-arrow.svg`}
                alt=""
                width={28}
                height={28}
                className="rotate-90 lg:rotate-0"
                unoptimized
              />
            </div>

            <div className="flex flex-col gap-3 rounded-[18px] border border-[#E3ECEC] bg-white p-[25px] lg:w-[318px]">
              <span className="text-[12px] font-bold tracking-[0.1em] text-[#51696B]">
                TRANSFORMATION
              </span>
              <h3 className="text-[19px] font-bold text-[#0C2E30]">
                Aggregate · classify · infer
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#51696B]">
                Each step is logged so the output can be traced back to its
                inputs.
              </p>
            </div>

            <div className="flex items-center justify-center py-1 lg:px-1">
              <Image
                src={`${ICON}lineage-arrow.svg`}
                alt=""
                width={28}
                height={28}
                className="rotate-90 lg:rotate-0"
                unoptimized
              />
            </div>

            <div className="flex flex-col gap-3 rounded-[18px] bg-[#10535A] p-6 text-white lg:w-[356px]">
              <span className="text-[12px] font-bold tracking-[0.1em] text-[#B7E4DF]">
                DERIVED METRIC
              </span>
              <h3 className="text-[19px] font-bold text-white">
                Visibility share · [MARKET]
              </h3>
              <div className="flex flex-wrap gap-2 pt-1">
                {CAVEAT_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-[#B7E4DF] px-2.5 py-1 text-[12px] font-bold text-[#07282C]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-8 text-center text-[13px] text-[#51696B]">
            Specimen lineage only. No real metric, market or customer is shown.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
