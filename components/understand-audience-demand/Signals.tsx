import { Section } from "@/components/client-and-board-reports/ui";
import {
  DatabaseIcon,
  ScaleIcon,
  TargetIcon,
  UserCheckIcon,
} from "@/components/prioritize-content/icons";
import {
  ImageCardGrid,
  InfoCardGrid,
  PhotoBanner,
  SplitFeature,
  StackHead,
  StepRow,
} from "@/components/prioritize-content/ui";
import { EyeIcon, ShieldCheckIcon } from "@/components/improve-internal-links/icons";
import {
  BarChartIcon,
  HalfCircleIcon,
  MessageCircleIcon,
} from "@/components/understand-brand-sentiment/icons";
import { IMG } from "./Hero";
import { BookIcon, CompassIcon, LineChartIcon, TrendingUpIcon, WalletIcon } from "./icons";

/** Section 2 — The distinction that matters most (interest is a signal, not a headcount) */
export function SignalNotHeadcount() {
  return (
    <Section>
      <SplitFeature
        eyebrow="The distinction that matters most"
        lines={["Interest is a signal, not a", "headcount"]}
        intro={[
          "Demand shows up as the interest people reveal through",
          "search, AI questions and research — but each of those is a",
          "different window on the same world. The goal is to read each",
          "honestly, not to mistake a relative signal for a count of people.",
        ]}
        points={[
          "A normalized interest index measures relative popularity, not people.",
          "Each signal family sees a different slice of demand.",
          "Modeled estimates are kept visibly distinct from observed ones.",
        ]}
        image={`${IMG}/signal-search-bar-laptop.webp`}
        alt="Hands typing on a laptop with a search bar floating above the keyboard"
      />
    </Section>
  );
}

/** Section 3 — The method (define, qualify, compare, review, plan) */
export function Method() {
  return (
    <Section bg="dark" id="method">
      <StackHead
        dark
        eyebrow="The method"
        lines={["Define, qualify, compare, review, plan"]}
        intro={[
          "A consistent sequence from a defined scope to an evidence-led plan — each step",
          "visible, with its sources.",
        ]}
      />
      <StepRow
        cols="5"
        steps={[
          { Icon: TargetIcon, mark: "01", title: "Define scope", text: "Fix the subject, place, language and period before anything else." },
          { Icon: ShieldCheckIcon, mark: "02", title: "Qualify data", text: "Confirm source, rights, sample and method for each signal." },
          { Icon: ScaleIcon, mark: "03", title: "Compare", text: "Compare like with like — or mark it not comparable." },
          { Icon: EyeIcon, mark: "04", title: "Review", text: "Read trends with intent, seasonality and uncertainty in view." },
          { Icon: UserCheckIcon, mark: "05", title: "Plan", text: "Turn qualified evidence into a human-reviewed next step." },
        ]}
      />
    </Section>
  );
}

/** Section 4 — The signal families (four windows on demand, never interchangeable) */
export function SignalFamilies() {
  return (
    <Section>
      <StackHead
        eyebrow="The signal families"
        lines={["Four windows on demand, never interchangeable"]}
        intro={[
          "Each source measures a different construct. Collapsing them into one “demand”",
          "number is how interpretation goes wrong.",
        ]}
      />
      <ImageCardGrid
        items={[
          {
            Icon: LineChartIcon,
            title: "Search interest",
            text: "Relative popularity within a stated sample, place and period — not an absolute count.",
            image: `${IMG}/family-search-interest.webp`,
            alt: "Hands typing on a laptop beneath a search bar",
          },
          {
            Icon: BarChartIcon,
            title: "Owned property",
            text: "Observed impressions and clicks for a verified property — not total market demand.",
            image: `${IMG}/family-owned-property.webp`,
            alt: "A smiling man working on a laptop in a dim room",
          },
          {
            Icon: MessageCircleIcon,
            title: "AI questions",
            text: "Themes in a documented prompt sample — not population frequency.",
            image: `${IMG}/family-ai-questions.webp`,
            alt: "A person holding an open laptop in one hand",
          },
          {
            Icon: DatabaseIcon,
            title: "First-party research",
            text: "Interest recorded under consent — not representative public sentiment.",
            image: `${IMG}/family-first-party-research.webp`,
            alt: "A man working on a laptop at a café table",
          },
        ]}
      />
    </Section>
  );
}

/** Section 5 — A crucial distinction (a relative index is not a search count) */
export function RelativeIndex() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="A crucial distinction"
        lines={["A relative index is not a", "search count"]}
        intro={[
          "A normalized interest index is a popularity curve scaled against",
          "itself — useful for direction, useless as a headcount. On its own",
          "it can’t tell you how many people searched; it needs its source,",
          "period, location and comparison basis to mean anything.",
        ]}
        points={[
          "An index of 0–100 is relative, not a number of people.",
          "It always travels with its source, period and place.",
          "Comparisons need the same basis, or they’re marked not comparable.",
          "A rising curve is direction, not demonstrated volume.",
        ]}
        image={`${IMG}/relative-index-search.webp`}
        alt="A woman typing on a laptop with a search field overlaid on the image"
      />
    </Section>
  );
}

/** Section 6 — Not all demand is the same (intent kept distinct) */
export function IntentClasses() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="Not all demand is the same"
        lines={["Intent kept distinct"]}
        intro={[
          "The same query count can hide very different needs. Merging intent classes distorts",
          "what demand actually means — so each stays its own.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: BookIcon, title: "Informational", text: "Someone wants to learn or understand a topic." },
          { Icon: CompassIcon, title: "Navigational", text: "Someone is trying to reach a specific place or brand." },
          { Icon: TrendingUpIcon, title: "Commercial", text: "Someone is researching before a potential purchase." },
          { Icon: WalletIcon, title: "Transactional", text: "Someone is ready to act or buy now." },
          { Icon: HalfCircleIcon, title: "Mixed or unknown", text: "Intent is ambiguous — labeled honestly, not forced." },
        ]}
      />
    </Section>
  );
}

/** Specimen chart: solid observed line, dashed modeled continuation. */
function ObservedVsModeled() {
  return (
    <figure className="rounded-[20px] border border-[#DCE8E8] bg-[#FAFCFC] p-[26px] shadow-[0_24px_48px_-32px_rgba(8,41,46,0.25)]">
      <p className="text-base font-bold leading-6 text-[#0C2E30]">Observed vs modeled</p>
      <p className="mt-0.5 text-[11px] leading-4 text-[#A0B2B1]">Specimen · relative index · no real values</p>

      <div className="relative mt-6">
        <svg
          viewBox="0 0 520 220"
          className="h-auto w-full"
          role="img"
          aria-label="Specimen chart: a solid observed line rises unevenly, then continues as a dashed modeled estimate. No real values."
        >
          <path d="M20 10v200h500" stroke="#DCE8E8" strokeWidth="1.5" fill="none" />
          <polyline
            points="36,170 110,144 182,156 256,114 330,98"
            fill="none"
            stroke="#0F5157"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M330 98 C 360 90, 380 82, 405 76 S 460 70, 482 66"
            fill="none"
            stroke="#1FAF9E"
            strokeWidth="4"
            strokeDasharray="10 8"
            strokeLinecap="round"
          />
          <circle cx="330" cy="98" r="5" fill="#0F5157" stroke="#FAFCFC" strokeWidth="2" />
        </svg>
        <div className="absolute right-[6%] top-0 max-w-[200px] rounded-xl bg-[#E3F2F0] px-3.5 py-2.5" aria-hidden="true">
          <p className="text-xs font-bold leading-4 text-[#0C2E30]">Dashed = modeled estimate</p>
          <p className="mt-0.5 text-[11px] leading-[14px] text-[#51696B]">never drawn like an observed value</p>
        </div>
      </div>

      <figcaption className="mt-5 flex flex-wrap gap-x-10 gap-y-2 pl-4 text-xs leading-4 text-[#51696B]">
        <span className="flex items-center gap-3">
          <span aria-hidden="true" className="h-1 w-6 rounded-full bg-[#0F5157]" />
          Observed
        </span>
        <span className="flex items-center gap-3">
          <span aria-hidden="true" className="h-1 w-6 bg-[repeating-linear-gradient(90deg,#1FAF9E_0_6px,transparent_6px_10px)]" />
          Modeled / forecast
        </span>
      </figcaption>
    </figure>
  );
}

/** Section 7 — The line we hold (observed is not the same as modeled) */
export function ObservedNotModeled() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="The line we hold"
        lines={["Observed is not the same", "as modeled"]}
        intro={[
          "The most misleading chart is one where a forecast looks",
          "exactly like a measurement. ZoiQuest is being designed so",
          "modeled demand is always drawn and labeled distinctly from",
          "what was actually observed.",
        ]}
        points={[
          "Observed series are solid; modeled series are dashed and labeled.",
          "A forecast is never presented as an actual metric.",
          "Method or version changes are marked, not smoothed over.",
        ]}
        visual={<ObservedVsModeled />}
      />
    </Section>
  );
}

/** Section 8 — The honest default (each source sees a different slice) */
export function HonestDefault() {
  return (
    <PhotoBanner
      image={`${IMG}/honest-default-team-whiteboard.webp`}
      minHeight="min-h-[441px]"
      eyebrow="The honest default"
      lines={["Each source sees a different slice."]}
      text={[
        "No single feed is “the market.” ZoiQuest is being built to say which slice a signal",
        "describes, how it was sampled and where it stops — rather than imply one",
        "curve speaks for all demand.",
      ]}
    />
  );
}
