import Image from "next/image";
import { ChartBarsIcon } from "@/components/prompt-research/icons";
import { CheckCircleIcon, GlobeIcon, ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { AlertCircleIcon, MapPinIcon } from "./icons";

const SCOPE = [
  { label: "Market", value: "Country / territory ≠ language" },
  { label: "Surface", value: "Search results · local features · AI" },
  { label: "Evidence", value: "Provider · window · device · limits" },
  { label: "Status", value: "Illustrative; no coverage claim" },
];

const SETTINGS = [
  { label: "Interface", value: "French" },
  { label: "Territory", value: "Japan" },
  { label: "Query language", value: "Japanese" },
];

const PREFLIGHT = [
  { text: "Territory declared", ok: true },
  { text: "Query language declared", ok: true },
  { text: "Device and collection window matched", ok: true },
  { text: "Source rights not confirmed", ok: false },
];

const FEATURES = [
  { Icon: GlobeIcon, lines: ["International", "structure"] },
  { Icon: MapPinIcon, lines: ["Location-sensitive", "search"] },
  { Icon: ChartBarsIcon, lines: ["Comparable", "observations"] },
  { Icon: ShieldCheckIcon, lines: ["Human-reviewed", "priorities"] },
];

/** Section 1 — Hero (International & Local SEO) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0A3A3E] lg:rounded-b-[80px]">
      <Image
        src="/images/international-local-seo-v2/hero-background-analyst.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#0A3A3E]/55" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pb-[72px] lg:pt-[100px]">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_500px] xl:gap-10">
          <div className="flex flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#00C8B8]">
              Platform / Content &amp; operations
            </p>
            <h1 className="animate-zq-fade-up text-5xl font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px]">
              <span className="block">International</span>
              <span className="block text-[#00C8B8]">&amp; Local SEO</span>
            </h1>
            <p
              className="animate-zq-fade-up max-w-[620px] text-lg leading-7 text-[#E3F2F0] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "260ms" }}
            >
              Understand how search and local discovery differ across countries,
              languages, and locations. ZoiQuest is designed to connect those
              signals with clear methods, coverage context, and evidence—so
              teams can make informed decisions without treating every market as
              the same.
            </p>
            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "380ms" }}
            >
              <PrimaryButton href="#site-structure">Explore the methodology</PrimaryButton>
              <GhostButton href="/#book-demo" withPlay>
                Book a demo
              </GhostButton>
            </div>
          </div>

          {/* Schematic scope card */}
          <div
            className="animate-zq-fade-up w-full max-w-[500px] rounded-[22px] border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm"
            style={{ animationDelay: "200ms" }}
          >
            <div className="rounded-[18px] bg-white p-6">
              <p className="text-lg font-bold text-[#0C2E30]">Scope &amp; evidence overview</p>
              <p className="mt-1 text-[13px] leading-5 text-[#2F4F52]">
                How a market question is framed. Schematic only — no live data or coverage claim.
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-3">
                {SCOPE.map((s) => (
                  <div key={s.label} className="rounded-[10px] border border-[#7FD6CC] bg-[#F4FBFA] px-4 py-3">
                    <dt className="text-[11px] text-[#2F4F52]">{s.label}</dt>
                    <dd className="mt-1 text-sm font-semibold leading-5 text-[#0C2E30]">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-[11px] text-[#2F4F52]">Example: one analyst, three separate settings</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {SETTINGS.map((s) => (
                  <li key={s.label} className="rounded-full bg-[#0C3E42] px-3 py-1.5 text-xs text-white/80">
                    {s.label} <span className="ml-1 font-semibold text-white">{s.value}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 rounded-[12px] bg-[#EAF7F5] p-4">
                <p className="text-xs font-semibold text-[#0C2E30]">Comparison preflight</p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {PREFLIGHT.map(({ text, ok }) => (
                    <li key={text} className="flex items-center gap-2 text-[13px] text-[#2F4F52]">
                      {ok ? (
                        <CheckCircleIcon className="size-4 shrink-0 text-[#00B3A4]" />
                      ) : (
                        <AlertCircleIcon className="size-4 shrink-0 text-[#E3A33A]" />
                      )}
                      {text}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-[#F2B84B] px-3 py-2 text-xs font-semibold text-white">
                  <span>Reason shown, no rank</span>
                  <span>Not yet comparable</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-y-8 lg:mt-20 lg:grid-cols-4">
          {FEATURES.map(({ Icon, lines }, i) => (
            <li
              key={lines[0]}
              className={`flex flex-col items-center gap-3 px-4 text-center ${
                i > 0 ? "lg:border-l lg:border-white/15" : ""
              } ${i % 2 === 1 ? "border-l border-white/15 lg:border-l" : ""}`}
            >
              <Icon className="size-9 text-[#00C8B8]" />
              <p className="text-[15px] leading-6 text-white sm:text-[17px]">
                {lines[0]}
                <br />
                {lines[1]}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
