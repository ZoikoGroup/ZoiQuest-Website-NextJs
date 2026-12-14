import { PrimaryButton } from "@/components/rank-tracking/ui";
import { INTRO, Lines, OutlineButton } from "@/components/client-and-board-reports/ui";

export const IMG = "/images/understand-brand-sentiment";

function Chip({
  children,
  tone = "grey",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "grey" | "teal" | "amber";
  className?: string;
}) {
  const color = {
    grey: "border-[#DCE8E8] bg-[#F2F6F6] text-[#51696B]",
    teal: "border-[#D2ECE8] bg-[#EAF6F4] text-[#0C2E30]",
    amber: "border-[#F3DDBA] bg-[#FDF3E4] text-[#9A6420]",
  }[tone];
  return (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-[10px] leading-3 ${color} ${className}`}>
      {children}
    </span>
  );
}

const BANDS = [
  { label: "Positive", w: "29%", cls: "bg-[#2E8B80] text-white" },
  { label: "Neutral", w: "27%", cls: "bg-[#CFE3E0] text-[#0C2E30]" },
  { label: "Mixed", w: "18%", cls: "bg-[#9EBAB5] text-[#0C2E30]" },
  { label: "Neg", w: "14%", cls: "bg-[#B86E68] text-white" },
  { label: "Uncr", w: "12%", cls: "bg-[#E3DCCB] text-[#5A5140]" },
];

/** Synthetic "sentiment evidence view" — a specimen, not a live product screen. */
function SpecimenView() {
  return (
    <div
      role="img"
      aria-label="Specimen sentiment evidence view: a stacked distribution of positive, neutral, mixed, negative and uncertain items, evidence-type chips and a redacted example quote. Illustration only."
      className="w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#DCE8E8] bg-white shadow-[0_32px_64px_-24px_rgba(8,41,46,0.35)]"
    >
      <div className="flex items-center gap-3 border-b border-[#EEF3F3] bg-[#F7FAFA] px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-[#E8A0A0]" />
          <span className="size-2 rounded-full bg-[#E9CF8F]" />
          <span className="size-2 rounded-full bg-[#8FD3CB]" />
        </span>
        <span className="mx-auto truncate rounded-full border border-[#DCE8E8] bg-white px-4 py-0.5 text-[10px] text-[#7A8F90]">
          app.zoiquest.com / plan / brand-sentiment
        </span>
      </div>

      <div className="flex flex-col gap-3 p-5" aria-hidden="true">
        <div className="flex items-center justify-between">
          <p className="text-base font-bold text-[#0C2E30]">Sentiment evidence view</p>
          <span className="rounded-full bg-[#DDF6F2] px-3 py-1 text-[10px] font-bold tracking-[0.6px] text-[#0C3B3E]">
            SPECIMEN
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Chip>Sample: partial coverage</Chip>
          <Chip>Window: fixed period</Chip>
          <Chip tone="amber">No single score</Chip>
        </div>

        <div className="flex items-baseline justify-between">
          <p className="text-[11px] font-semibold text-[#0C2E30]">Distribution of evaluative stance</p>
          <p className="text-[9px] text-[#A0B2B1]">illustrative proportions</p>
        </div>
        <div className="flex h-6 overflow-hidden">
          {BANDS.map((b) => (
            <span key={b.label} style={{ width: b.w }} className={`flex items-center px-2 text-[9px] font-semibold ${b.cls}`}>
              {b.label}
            </span>
          ))}
        </div>
        <p className="-mt-1 text-[9px] text-[#A0B2B1]">
          Each band carries a text label — never color alone · denominator shown, not a verdict
        </p>

        <p className="text-[11px] font-semibold text-[#0C2E30]">Each item classified by evidence type</p>
        <div className="flex flex-wrap gap-1.5">
          <Chip tone="teal">Observed mention</Chip>
          <Chip tone="teal">Explicit stance</Chip>
          <Chip tone="amber">Machine inference</Chip>
          <Chip tone="teal">Quote attribution</Chip>
        </div>

        <div className="rounded-xl border border-[#DCE8E8] bg-[#FAFCFC] p-3">
          <div className="flex gap-1.5">
            <Chip tone="amber">inferred · review</Chip>
            <Chip>source: review site</Chip>
          </div>
          <div className="mt-2 flex items-end justify-between gap-3">
            <p className="text-[10px] leading-4 text-[#2B4A4D]">
              “Setup took a while but support from
              <br />
              [name redacted] fixed it — mixed feelings.”
            </p>
            <p className="shrink-0 text-[9px] text-[#A0B2B1]">label: Mixed · why shown</p>
          </div>
        </div>

        <p className="rounded-lg border border-[#F3DDBA] bg-[#FDF3E4] px-3 py-2 text-[10px] font-semibold text-[#9A6420]">
          A mention is not an opinion · personal data redacted · no machine label triggers action
        </p>

        <div className="grid grid-cols-5 gap-1.5">
          {["Define", "Qualify", "Classify", "Validate", "Act (human)"].map((s, i) => (
            <span
              key={s}
              className={`truncate rounded-md px-2 py-1.5 text-[9px] font-semibold text-[#0C2E30] ${
                i === 4 ? "bg-[#DDF6F2]" : "bg-[#EEF3F3]"
              }`}
            >
              {s}
            </span>
          ))}
        </div>
        <p className="rounded-md border border-[#EEF3F3] px-3 py-1 text-[9px] text-[#A0B2B1]">
          Illustration only · coverage is a sample, not all customers · not a live classifier
        </p>
      </div>
    </div>
  );
}

/** Section 1 — Hero (Understand brand sentiment) */
export default function Hero() {
  return (
    <section className="w-full overflow-hidden rounded-b-[40px] bg-[#EAF4F3] lg:rounded-b-[80px]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] xl:grid-cols-[1fr_460px] xl:gap-12 xl:pb-[108px] xl:pt-[86px] min-[1400px]:grid-cols-[1fr_500px]">
        <div className="flex flex-col items-start gap-5">
          <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#00B5A6]">
            Use cases / Plan &amp; optimize
          </p>
          <h1
            className="animate-zq-fade-up text-[length:min(44px,10.5vw)] font-bold leading-[1.02] tracking-[-0.025em] text-[#0C2E30] sm:text-6xl lg:text-[80px] lg:leading-[0.975] xl:text-[length:min(80px,calc((100vw_-_256px)*0.0676))] [&>span]:block [&>span]:whitespace-nowrap"
            style={{ animationDelay: "100ms" }}
          >
            {/* Always three lines; from `xl` the size scales so each line fits beside the specimen. */}
            <span>Understand brand </span>
            <span>
              sentiment, <span className="text-[#00C8B8]">in</span>{" "}
            </span>
            <span>
              <span className="text-[#00C8B8]">context</span>.
            </span>
          </h1>
          <p
            className={`animate-zq-fade-up max-w-[640px] text-[#0C2E30] xl:max-w-none ${INTRO}`}
            style={{ animationDelay: "220ms" }}
          >
            <Lines
              text={[
                "See how brand mentions, expressed opinions and inferred sentiment",
                "differ — and why source coverage and context decide what a label",
                "can responsibly mean. A mention, by itself, is not an opinion.",
              ]}
            />
          </p>
          <div
            className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 whitespace-nowrap pt-3 sm:flex-nowrap"
            style={{ animationDelay: "340ms" }}
          >
            <PrimaryButton href="/#book-demo">Book a demo</PrimaryButton>
            <OutlineButton href="#method">See the method</OutlineButton>
          </div>
        </div>

        <div className="animate-zq-fade-up flex justify-center xl:justify-end" style={{ animationDelay: "420ms" }}>
          <SpecimenView />
        </div>
      </div>
    </section>
  );
}
