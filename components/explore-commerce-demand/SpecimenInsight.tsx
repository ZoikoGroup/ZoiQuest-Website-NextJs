import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LABELS = [
  { label: "Source family", value: "[Search observation]" },
  { label: "As-of date", value: "[dd Mon yyyy]" },
  { label: "Rights basis", value: "[Public / licensed]" },
  { label: "Unit", value: "[Defined unit]" },
  { label: "Exclusions", value: "[Stated exclusions]" },
  { label: "Uncertainty", value: "[Qualitative note]" },
];

const MISSING_STATES = [
  {
    icon: "/images/explore-commerce-demand/icons/state-absent.svg",
    title: "Absent",
    text: (
      <>
        No observation exists for
        <br className="hidden min-[1400px]:inline" /> this item.
      </>
    ),
  },
  {
    icon: "/images/explore-commerce-demand/icons/state-suppressed.svg",
    title: "Suppressed",
    text: (
      <>
        Withheld for privacy or
        <br className="hidden min-[1400px]:inline" /> rights.
      </>
    ),
  },
  {
    icon: "/images/explore-commerce-demand/icons/state-stale.svg",
    title: "Stale",
    text: (
      <>
        Older than the window we
        <br className="hidden min-[1400px]:inline" /> allow.
      </>
    ),
  },
  {
    icon: "/images/explore-commerce-demand/icons/state-small-sample.svg",
    title: "Small sample",
    text: (
      <>
        Too few to support a
        <br className="hidden min-[1400px]:inline" /> conclusion.
      </>
    ),
  },
];

/** Section 10 — SPECIMEN TICKET + UNKNOWN (One insight, fully labelled) */
export default function SpecimenInsight() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[740px] flex-col items-center gap-[14.8px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Specimen insight
            </p>
            <SplitText
              as="h2"
              text="One insight, fully labelled"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              A fictional illustration. Every real insight would carry the same
              six labels.
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="relative mt-12 grid grid-cols-1 rounded-[28px] border border-[#DCE8E8] bg-white shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] lg:mt-16 lg:grid-cols-[340px_1fr]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[13px] left-[327px] z-10 hidden size-[26px] rounded-full border border-[#DCE8E8] bg-white lg:block"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[13px] left-[327px] z-10 hidden size-[26px] rounded-full border border-[#DCE8E8] bg-white lg:block"
            />

            <div className="flex flex-col items-start gap-3.5 rounded-t-[28px] border-b-2 border-dashed border-[#B8D9D5] bg-[#F4F8F8] p-7 sm:p-9 lg:rounded-l-[28px] lg:rounded-tr-none lg:border-b-0 lg:border-r-2">
              <span className="inline-flex h-[27px] items-center rounded-full border border-[#F0D58F] bg-[#FFF6E0] px-[11px] text-[12px] font-bold leading-[15.3px] text-[#8F6209]">
                Specimen · fictional
              </span>
              <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                [Product category]
              </h3>
              <p className="max-w-[274px] text-[15px] leading-6 text-[#4A5F62]">
                A made-up example showing how an
                <br className="hidden lg:inline" /> insight is described, not a
                result.
              </p>
              <span className="flex size-12 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                <Image
                  src="/images/explore-commerce-demand/icons/ticket-category.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3">
              {LABELS.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex flex-col justify-center gap-2 px-7 py-8 ${
                    i < 3 ? "border-b border-[#DCE8E8]" : "border-b sm:border-b-0 border-[#DCE8E8] last:border-b-0"
                  } ${i % 3 !== 0 ? "sm:border-l sm:border-[#DCE8E8]" : ""}`}
                >
                  <span className="text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.06em] text-[#4A5F62]">
                    {item.label}
                  </span>
                  <span className="text-[17px] font-semibold leading-[21.67px] text-[#07282C]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {MISSING_STATES.map((item, i) => (
            <Reveal key={item.title} delay={i * 65}>
              <div className="flex h-full min-h-[119px] items-start gap-3.5 rounded-[18px] border border-dashed border-[#9FB6B8] bg-white p-[21px]">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
