import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RULES = [
  { icon: "/images/explore-commerce-demand/icons/rule-market.svg", label: "Market" },
  { icon: "/images/explore-commerce-demand/icons/rule-currency.svg", label: "Currency" },
  { icon: "/images/explore-commerce-demand/icons/rule-item.svg", label: "Item & variant" },
  { icon: "/images/explore-commerce-demand/icons/rule-platform.svg", label: "Platform" },
  { icon: "/images/explore-commerce-demand/icons/rule-device.svg", label: "Device" },
  { icon: "/images/explore-commerce-demand/icons/rule-unit.svg", label: "Unit" },
  { icon: "/images/explore-commerce-demand/icons/rule-timeframe.svg", label: "Timeframe" },
  { icon: "/images/explore-commerce-demand/icons/rule-availability.svg", label: "Availability" },
];

/** Section 09 — COMPARISON GATES (Only the same units can be compared) */
export default function ComparisonRules() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,546px)_1fr] lg:gap-8 xl:gap-12 min-[1400px]:grid-cols-[546px_608px] min-[1400px]:gap-[86px]">
          <Reveal>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
                / Comparison rules
              </p>
              <SplitText
                as="h2"
                lines={["Only the same units can", "be compared"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="max-w-[535px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
                Every gate must match. If one differs, the comparison is
                <br className="hidden xl:inline" /> blocked, with a reason.
              </p>

              <div className="flex flex-wrap gap-2 pt-3">
                {RULES.map((rule) => (
                  <span
                    key={rule.label}
                    className="inline-flex h-[42px] items-center gap-2 rounded-full border border-[#00C8B8]/40 bg-[#00C8B8]/10 px-4 text-[15px] font-semibold leading-[19.12px] text-white"
                  >
                    <Image
                      src={rule.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                    <span>{rule.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div
              aria-label="Illustrative blocked comparison"
              className="flex flex-col gap-[18px] rounded-[28px] bg-white p-6 shadow-[0_30px_70px_0_rgba(0,0,0,0.35)] sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[19px] font-bold leading-[24.23px] text-[#07282C]">
                  Comparison blocked
                </h3>
                <span className="inline-flex h-[27px] items-center rounded-full border border-[#F0D58F] bg-[#FFF6E0] px-[11px] text-[12px] font-bold leading-[15.3px] text-[#8F6209]">
                  Illustrative
                </span>
              </div>

              <div className="flex flex-col items-center gap-3 px-2 sm:flex-row">
                <div className="flex h-[52px] w-full flex-1 items-center justify-center rounded-[14px] border border-[#DCE8E8] bg-[#F4F8F8] px-4 text-[14px] font-semibold leading-[17.85px] text-[#07282C]">
                  Market A · Currency X
                </div>
                <Image
                  src="/images/explore-commerce-demand/icons/blocked-mismatch.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <div className="flex h-[52px] w-full flex-1 items-center justify-center rounded-[14px] border border-[#DCE8E8] bg-[#F4F8F8] px-4 text-[14px] font-semibold leading-[17.85px] text-[#07282C]">
                  Market B · Currency Y
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-[14px] border border-[#EFB9BD] bg-[#FBE9EA] p-[18px]">
                <Image
                  src="/images/explore-commerce-demand/icons/blocked-alert.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="mt-[2px] size-[22px] shrink-0"
                />
                <p className="text-[15px] leading-[22.5px] text-[#6B1F26]">
                  <strong className="font-bold">Why:</strong> the currency and
                  locale differ. Normalized trends,
                  <br className="hidden min-[1400px]:inline" /> impressions,
                  seller offers and revenue are not averaged across
                  <br className="hidden min-[1400px]:inline" /> markets or
                  platforms.
                </p>
              </div>

              <p className="text-[14px] leading-[17.85px] text-[#4A5F62]">
                Show each market separately instead.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
