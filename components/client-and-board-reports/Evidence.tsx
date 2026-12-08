import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT_DARK } from "@/components/content-opportunities/ui";
import { Eyebrow } from "@/components/rank-tracking/ui";
import {
  BanIcon,
  CheckCircleIcon,
  CloudOffIcon,
  HelpCircleIcon,
  LockIcon,
  NotEqualIcon,
  PencilRulerIcon,
  SearchIcon,
  SparklesIcon,
  UserCheckIcon,
  WandIcon,
} from "./icons";
import {
  IconTile,
  IllustrativePill,
  ImageBanner,
  IMG,
  INTRO,
  Lines,
  Section,
  SectionHead,
} from "./ui";

/** Section 8 — Search and AI signals (different signals stay in different lanes) */
export function SearchSignals() {
  const lanes = [
    {
      Icon: SearchIcon,
      title: "Search signals",
      lines: ["Clicks and impressions as the provider defines them.", "Positions are provider aggregates."],
      cls: "border-[#DCE8E8] bg-white",
    },
    {
      Icon: SparklesIcon,
      title: "AI citations",
      lines: ["Sampled answers only.", "A source reference or a brand mention, with context."],
      cls: "border-[#BFE9E4] bg-[#E3F5F3]",
    },
    {
      Icon: WandIcon,
      title: "Estimates",
      lines: ["Model-dependent values with stated uncertainty.", "Never first-party traffic or revenue."],
      cls: "border-[#DCE8E8] bg-[#F4F8F8]",
    },
  ];

  return (
    <Section bg="white">
      <SectionHead
        layout="center"
        eyebrow="Search and AI signals"
        lines={["Different signals stay in different lanes"]}
        intro="Rankings, citations, clicks and mentions are never collapsed into one figure."
      />
      <Reveal delay={80}>
        <div className="mt-12 lg:mt-16">
          <ImageBanner
            src={`${IMG}/signals-laptop-notebook.webp`}
            alt="An open notebook and pen beside a closed-screen laptop on a white desk"
            caption="Different questions need different evidence"
          />
        </div>
      </Reveal>
      <div className="mt-12 flex flex-col items-stretch gap-4 lg:mt-16 lg:flex-row lg:items-center lg:gap-0">
        {lanes.map((l, i) => (
          <div key={l.title} className="contents">
            {i > 0 && (
              <span
                aria-hidden="true"
                className="flex shrink-0 items-center justify-center text-[28px] font-bold text-[#0A6B66] lg:w-16"
              >
                ≠
              </span>
            )}
            <Reveal delay={i * 100} className="flex-1 self-stretch">
              <div className={`flex h-full flex-col gap-4 rounded-[24px] border p-7 ${l.cls}`}>
                <IconTile Icon={l.Icon} />
                <h3 className="text-xl font-bold leading-7 text-[#0C2E30]">{l.title}</h3>
                {l.lines.map((t) => (
                  <p key={t} className="text-[15px] leading-6 text-[#51696B]">
                    {t}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-14 max-w-[780px] text-center text-[13px] leading-5 text-[#51696B]">
        <Lines
          text={[
            "Country is not language, and coverage is not a translated interface. Local semantics and source eligibility decide what can be",
            "compared.",
          ]}
        />
      </p>
    </Section>
  );
}

/** Section 9 — Audience and market caveats (country is not language) */
export function MarketCaveats() {
  const cards = [
    {
      title: "Country ≠ language",
      text: "A market and the language people search in are separate choices. Reports name both, and never merge them.",
      image: `${IMG}/caveat-country-language-map.webp`,
      alt: "Hands turning the pages of a large printed map",
    },
    {
      title: "Coverage ≠ translated interface",
      text: "What a source covers is independent of the language of the report. Number and time conventions are defined once, in the open.",
      image: `${IMG}/caveat-coverage-street-sign.webp`,
      alt: "A tiled street sign written in Chinese and Portuguese",
    },
  ];

  return (
    <Section bg="white">
      <SectionHead
        layout="center"
        eyebrow="Audience and market caveats"
        lines={["Country is not language. Coverage is not translation."]}
      />
      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 100} className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white">
              <div className="relative h-[220px] sm:h-[240px]">
                <Image src={c.image} alt={c.alt} fill sizes="(max-width: 1024px) 100vw, 608px" className="object-cover" />
              </div>
              <div className="flex flex-col gap-2 p-7">
                <h3 className="text-xl font-bold leading-7 text-[#0C2E30]">{c.title}</h3>
                <p className="text-[15px] leading-6 text-[#51696B]">{c.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Section 10 — Result states (eight honest states for any figure) */
export function ResultStates() {
  const states = [
    { Icon: CheckCircleIcon, title: "Available", text: "Eligible and comparable.", border: "border-[#00C8B8]" },
    { Icon: PencilRulerIcon, title: "Illustrative", text: "Shape only, not data.", border: "border-[#00C8B8] border-dashed", dashed: true },
    { Icon: UserCheckIcon, title: "In review", text: "Awaiting a human reviewer.", border: "border-[#8EA2F0]" },
    { Icon: HelpCircleIcon, title: "Unknown", text: "No licensed evidence yet.", border: "border-[#F0B44C]" },
    { Icon: NotEqualIcon, title: "Incompatible", text: "Windows or methods differ.", border: "border-[#E58A86]" },
    { Icon: LockIcon, title: "Private", text: "Outside this audience.", border: "border-[#9AA8A8]" },
    { Icon: BanIcon, title: "Revoked", text: "Withdrawn with a reason.", border: "border-[#9AA8A8]" },
    { Icon: CloudOffIcon, title: "Unavailable", text: "Source delayed or missing.", border: "border-[#F0B44C]" },
  ];

  return (
    <Section bg="tint">
      <SectionHead
        eyebrow="Result states"
        lines={["Eight honest states for", "any figure"]}
        intro={[
          "Some source or period evidence is unavailable; the report",
          "should say what is missing, not display zero.",
        ]}
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {states.map((s, i) => (
          <Reveal key={s.title} delay={(i % 4) * 70} className="h-full">
            <div
              className={`flex h-full flex-col gap-3 rounded-[20px] border bg-white p-6 ${s.border} ${
                s.dashed ? "border-2" : "border border-t-[3px]"
              }`}
            >
              <IconTile Icon={s.Icon} />
              <p className="pt-1 text-lg font-bold leading-6 text-[#0C2E30]">{s.title}</p>
              <p className="text-[15px] leading-6 text-[#51696B]">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Section 11 — Data freshness (say how fresh the data is, every time) */
export function DataFreshness() {
  const rows = [
    { label: "Snapshot time", value: "[Date, time, timezone]", marker: "teal" },
    { label: "Known delay", value: "[Provider lag, if any]", marker: "teal" },
    { label: "Preliminary", value: "May change after review.", marker: "striped" },
    { label: "Superseded", value: "Replaced by a later version.", marker: "grey" },
  ] as const;

  return (
    <Section bg="dark">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow tone="dark">Data freshness</Eyebrow>
            <SplitText
              as="h2"
              lines={["Say how fresh the data is,", "every time"]}
              className={H2_FIT_DARK}
            />
            <p className={`${INTRO} text-[#CFE7E4]`}>
              <Lines
                text={[
                  "A snapshot time, any known delay, and whether a figure is",
                  "preliminary or superseded. Missing is never mapped to zero.",
                ]}
              />
            </p>
          </div>
        </Reveal>
        <div className="flex flex-col gap-3">
          {rows.map((r, i) => (
            <Reveal key={r.label} delay={i * 80}>
              <div className="grid grid-cols-[16px_120px_1fr] items-center gap-4 rounded-2xl border border-white/10 bg-[#14363A] px-6 py-[18px] sm:grid-cols-[16px_180px_1fr]">
                {r.marker === "striped" ? (
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-[2px]"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(135deg, #F0B44C 0 2px, transparent 2px 4px)",
                    }}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`size-3 rounded-full ${r.marker === "teal" ? "bg-[#00C8B8]" : "bg-[#9AA8A8]"}`}
                  />
                )}
                <span className="text-[15px] font-semibold text-white">{r.label}</span>
                <span className="text-[15px] text-[#CFE7E4]">{r.value}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Section 12 — Chart alternative (every chart has a text and table twin) */
export function ChartTwin() {
  return (
    <Section bg="white">
      <SectionHead
        eyebrow="Chart alternative"
        lines={["Every chart has a text and", "table twin"]}
        intro={[
          "Keyboard and screen-reader access, with legible zoom. A",
          "chart never stands alone.",
        ]}
      />
      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
        <Reveal className="h-full">
          <figure className="flex h-full min-h-[340px] flex-col rounded-[24px] border border-[#DCE8E8] bg-white p-7">
            <svg
              viewBox="0 0 500 220"
              className="w-full flex-1"
              role="img"
              aria-label="Illustrative line chart with no values: a solid line rising above a flatter dashed comparison line"
            >
              {[10, 80, 150, 218].map((y) => (
                <line key={y} x1="28" x2="494" y1={y} y2={y} stroke="#DCE8E8" strokeWidth="1.5" />
              ))}
              <path
                d="M28 134 C 90 116, 160 126, 210 128 S 260 110, 300 88 S 400 60, 494 52"
                fill="none"
                stroke="#00C8B8"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength={440}
                className="animate-zq-draw-chart"
              />
              <path
                d="M28 160 C 100 152, 170 166, 230 160 S 300 142, 360 140 S 450 136, 494 134"
                fill="none"
                stroke="#9AA8A8"
                strokeWidth="3"
                strokeDasharray="9 7"
              />
            </svg>
            <figcaption className="mt-6">
              <IllustrativePill />
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={100} className="h-full">
          <div className="h-full rounded-[24px] border border-[#DCE8E8] bg-[#F4F8F8] p-7">
            <p className="text-base font-bold text-[#0C2E30]">Text summary</p>
            <p className="mt-3 text-[15px] leading-6 text-[#51696B]">
              [One sentence describing the direction and the limits of the comparison.]
            </p>
            <p className="mt-6 text-base font-bold text-[#0C2E30]">Data table</p>
            <div aria-hidden="true" className="mt-3 grid grid-cols-3 gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="h-7 rounded-lg border border-[#E1EBEB] bg-white" />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={80}>
        <div className="mt-16">
          <ImageBanner
            src={`${IMG}/chart-twin-pen-on-report.webp`}
            alt="A hand holding a pen over a printed report with a table and a ring chart"
            caption="Same evidence, readable in any format"
          />
        </div>
      </Reveal>
    </Section>
  );
}
