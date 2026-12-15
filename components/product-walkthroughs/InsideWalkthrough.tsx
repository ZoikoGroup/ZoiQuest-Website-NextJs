import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/product-walkthroughs/icons/";

const NOTES = [
  "Choose the site, query set and period first.",
  "Each bar is a separate observation, not a funnel.",
  '"Indexed" here isn\'t proof Google indexed it.',
  "Note what's unknown before drawing conclusions.",
] as const;

const METRICS = [
  { label: "QUERIES TRACKED", value: "[N]" },
  { label: "PERIOD", value: "[DATES]" },
  { label: "LAST UPDATED", value: "[TIME]" },
] as const;

const BARS = [
  { label: "Pages found", value: "[FOUND COUNT]", svg: "bar-found.svg" },
  { label: "Pages indexed", value: "[INDEXED COUNT]", svg: "bar-indexed.svg" },
  { label: "Pages ranking", value: "[RANKING COUNT]", svg: "bar-ranking.svg" },
] as const;

export default function InsideWalkthrough() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Inside a walkthrough
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Annotated screens, explained in plain words"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[523px] text-[17px] leading-[1.65] text-[#B7CCCD]">
              From W01, the SEO visibility overview. Numbered notes explain
              each part of a sample screen, and everything is also written as
              text.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <ol className="space-y-4.5">
            {NOTES.map((text, idx) => (
              <Reveal key={text} delay={0.05 * idx}>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#00C8B8] text-[14px] font-extrabold text-[#07282C]">
                    {idx + 1}
                  </span>
                  <span className="text-[15px] leading-[1.55] text-[#C9DADB]">
                    {text}
                  </span>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={0.14}>
            <div className="flex flex-col gap-5 rounded-[22px] border border-[#1E4448] bg-[#0E3A3F] p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[15px] font-bold text-white">
                  SEO visibility · [SITE] · [PERIOD]
                </p>
                <span className="rounded-full bg-[#FCD9C4]/12 px-2.5 py-1 text-[12px] font-bold text-[#FCD9C4]">
                  ILLUSTRATIVE DATA
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[14px] border border-[#1E4448] bg-[#133236] p-[17px]"
                  >
                    <p className="text-[12px] font-bold tracking-[0.06em] text-[#7FA3A5]">
                      {m.label}
                    </p>
                    <p className="mt-1.5 text-[24px] font-extrabold text-white sm:text-[26px]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                {BARS.map((bar) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-4 text-[13px]">
                      <span className="text-[#C9DADB]">{bar.label}</span>
                      <span className="font-bold text-white">{bar.value}</span>
                    </div>
                    <Image
                      src={`${ICON}${bar.svg}`}
                      alt=""
                      width={667}
                      height={10}
                      className="h-[10px] w-full rounded-full object-cover"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-1 text-[13px] text-[#7FA3A5]">
                <Image
                  src={`${ICON}sample-info.svg`}
                  alt=""
                  width={14}
                  height={14}
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Sample screen built from synthetic data. Not a real ZoiQuest
                  dashboard.
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
