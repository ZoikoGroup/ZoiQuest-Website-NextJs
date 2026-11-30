import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { CheckCircleIcon, GlobeIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import { AlertCircleIcon, MapPinIcon } from "./icons";

const CHECKS = [
  { label: "Consistent source", ok: true },
  { label: "Territory", ok: true },
  { label: "Query language", ok: true },
  { label: "Device", ok: true },
  { label: "Collection window", ok: false },
  { label: "Measurement method", ok: true },
];

const POINTS = [
  { Icon: GlobeIcon, text: "Naive rank or volume comparison is blocked when periods, devices or sources differ." },
  { Icon: MapPinIcon, text: "If eligibility fails, we explain why rather than showing a ranking." },
  { Icon: TranslateIcon, text: "Market and language stay separate dimensions throughout." },
];

/** Section 12 — Comparisons (compare what is comparable) */
export default function Compare() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[88px]">
          <Reveal>
            <div className="rounded-[28px] bg-gradient-to-br from-[#10535A] via-[#0C3E42] to-[#07282C] p-6 shadow-[0_30px_60px_-24px_rgba(7,40,44,0.5)] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <p className="text-lg font-bold text-white">Comparison preflight</p>
                <span className="rounded-full border border-[#00C8B8]/40 bg-[#00C8B8]/15 px-2.5 py-1 text-[11px] font-semibold text-[#8FE0D6]">
                  Illustrative
                </span>
              </div>
              <ul className="mt-4 flex flex-col gap-3">
                {CHECKS.map(({ label, ok }) => (
                  <li
                    key={label}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-white/10 bg-white/[0.07] px-4 py-3"
                  >
                    <span className="flex items-center gap-3 text-[15px] text-white">
                      {ok ? (
                        <CheckCircleIcon className="size-[18px] text-[#00C8B8]" />
                      ) : (
                        <AlertCircleIcon className="size-[18px] text-[#E3A33A]" />
                      )}
                      {label}
                    </span>
                    <span className="text-xs text-white/60">{ok ? "Declared" : "Differs"}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-[10px] border border-[#E3A33A]/60 bg-[#E3A33A]/10 px-4 py-3.5 text-[13px] leading-5 text-[#F2C46B]">
                Insufficient parity: the sample comparison is disabled and the reason is explained instead of ranking.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col gap-4">
              <Eyebrow>Comparisons</Eyebrow>
              <SplitText as="h2" lines={["Compare what is", "comparable"]} className={H2_FIT} />
              <p className="text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                Like-for-like comparisons need a consistent source, territory,
                query language, device, collection window and measurement method.
              </p>
              <ul className="mt-2 flex flex-col gap-4">
                {POINTS.map(({ Icon, text }) => (
                  <li key={text} className="flex items-start gap-3 text-[15px] leading-6 text-[#2F4F52]">
                    <Icon className="mt-0.5 size-5 shrink-0 text-[#00B3A4]" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
