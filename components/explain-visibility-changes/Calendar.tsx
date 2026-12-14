import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DAYS = Array.from({ length: 28 }, (_, idx) => {
  if (idx < 10) return "baseline" as const;
  if (idx < 13) return "gap" as const;
  if (idx < 23) return "comparison" as const;
  return "preliminary" as const;
});

const PILLS = [
  {
    icon: "/images/explain-visibility-changes/icons/calendar-timezone.svg",
    label: "Timezone shown",
  },
  {
    icon: "/images/explain-visibility-changes/icons/calendar-length.svg",
    label: "Same length",
  },
  {
    icon: "/images/explain-visibility-changes/icons/calendar-complete.svg",
    label: "Complete days only",
  },
  {
    icon: "/images/explain-visibility-changes/icons/calendar-incomplete.svg",
    label: "Incomplete, flagged",
  },
];

/** Section 05 — CALENDAR (Compare like periods, or don’t compare) */
export default function Calendar() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[863px] flex-col items-center gap-[14.9px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Baseline &amp; comparison windows
            </p>
            <SplitText
              as="h2"
              text="Compare like periods, or don’t compare"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[760px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Both windows are named, complete and in the same timezone. A
              recent,
              <br className="hidden md:inline" /> incomplete window is flagged as
              preliminary.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="relative mt-12 h-[220px] w-full overflow-hidden rounded-[28px] sm:h-[280px] lg:mt-16"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #0F5058 0%, #07282C 100%)",
            }}
          >
            <Image
              src="/images/explain-visibility-changes/terms-magnifying-laptop.png"
              alt="Analyst working on a laptop"
              fill
              sizes="(max-width: 1440px) 100vw, 1240px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={130}>
          <div
            aria-label="Illustrative calendar strip with a baseline and a comparison window"
            className="mt-12 flex flex-col gap-5 rounded-[28px] border border-[#DCE8E8] bg-white p-5 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:p-9 lg:mt-16"
          >
            <div className="grid grid-cols-14 gap-1 sm:grid-cols-28">
              {DAYS.map((kind, i) => {
                if (kind === "preliminary") {
                  return (
                    <div
                      key={i}
                      className="h-11 rounded-[6px] border border-[#F0D58F]"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(135deg, #FFF6E0 0px, #FFF6E0 5px, #F2D58F 5px, #F2D58F 10px)",
                      }}
                    />
                  );
                }
                const styles =
                  kind === "baseline"
                    ? "bg-[#DFE6E7] border-[#C5D1D3]"
                    : kind === "comparison"
                      ? "bg-[#BFE9E3] border-[#7FCFC6]"
                      : "bg-[#F4F8F8] border-[#DCE8E8]";
                return (
                  <div
                    key={i}
                    className={`h-11 rounded-[6px] border ${styles}`}
                  />
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-28 sm:gap-1">
              <div className="flex h-[37px] items-center rounded-[8px] bg-[#DFE6E7] px-3 py-2.5 sm:col-span-10">
                <span className="text-[13px] font-bold leading-[16.57px] text-[#4A5F62]">
                  Baseline period
                </span>
              </div>
              <div className="flex h-[37px] items-center rounded-[8px] bg-[#BFE9E3] px-3 py-2.5 sm:col-span-10 sm:col-start-14">
                <span className="text-[13px] font-bold leading-[16.57px] text-[#10535A]">
                  Comparison period
                </span>
              </div>
              <div className="flex h-[37px] items-center rounded-[8px] bg-[#FFF6E0] px-3 py-2.5 sm:col-span-5">
                <span className="text-[13px] font-bold leading-[16.57px] text-[#8F6209]">
                  Preliminary
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-[#E0F4F1] px-[14px] py-[9px] text-[14px] font-semibold leading-[17.85px] text-[#10535A]"
                >
                  <Image
                    src={pill.icon}
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <span>{pill.label}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={170}>
          <p className="mt-12 text-center text-[13px] leading-[19.5px] text-[#4A5F62] lg:mt-16">
            An earlier period is not assumed to be “normal”, and a trend is
            never read as cause or forecast.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
