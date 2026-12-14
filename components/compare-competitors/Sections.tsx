import { QuoteIcon, SparklesIcon } from "@/components/ai-visibility/icons";
import IconCardGrid from "@/components/audit-technical-seo/IconCardGrid";
import ImageCardGrid from "@/components/audit-technical-seo/ImageCardGrid";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { TrendUpIcon } from "@/components/competitor-benchmarking/icons";
import SplitFeature from "@/components/content-opportunities/SplitFeature";
import { UsersIcon } from "@/components/international-local-seo-v2/icons";
import { ChartBarsIcon, TranslateIcon } from "@/components/prompt-research/icons";
import {
  BriefcaseIcon,
  BuildingIcon,
  ClockIcon,
  CompareIcon,
  GlobeIcon,
  PulseIcon,
} from "@/components/rank-tracking/icons";
import {
  DatabaseIcon,
  GaugeIcon,
  GridIcon,
  LinkIcon,
  ListOrderedIcon,
  SearchIcon,
} from "@/components/technical-site-audits/icons";

const IMG = "/images/compare-competitors";

/** Section 2 — The task (start with a fair peer set) */
export function TheTask() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The task"
      lines={["Start with a fair peer set"]}
      intro="Most competitive comparisons fail before they begin — by comparing against whoever happens to rank, in whatever market, over whatever period. A fair comparison starts by defining a defensible set of peers, on purpose."
      points={[
        "Choose peers who compete for the same intent.",
        "Fix the market, language and period first.",
        "A cohort is a selection — not proof of rivalry.",
      ]}
      image={`${IMG}/task-fair-peer-set.webp`}
      alt="Hands pointing a stylus at trading charts on a tablet beside several monitors"
    />
  );
}

/** Section 3 — The distinction that matters most (signals that are not interchangeable) */
export function Signals() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="The distinction that matters most"
      title="Signals that are not interchangeable"
      intro={`A competitor can lead on one and trail on another. Collapsing them into a single "winner" hides the truth — so each stays its own measure.`}
      items={[
        { Icon: SearchIcon, title: "Search ranks", text: "Observed positions for defined queries." },
        { Icon: GridIcon, title: "SERP features", text: "Which result features appear, and for whom." },
        { Icon: SparklesIcon, title: "AI mentions", text: "Named in sampled AI answers." },
        { Icon: QuoteIcon, title: "AI citations", text: "Attributed as a source — distinct from a mention." },
        { Icon: LinkIcon, title: "Backlinks", text: "Link and authority patterns, with provenance." },
        { Icon: TrendUpIcon, title: "Demand", text: "Relative interest signals, disclosed." },
      ]}
    />
  );
}

/** Section 4 — Read it honestly (a cohort is a selection, not a scoreboard) */
export function CohortSelection() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Read it honestly"
      lines={["A cohort is a selection,", "not a scoreboard"]}
      intro="Putting brands in a cohort doesn't make them rivals, and a bigger number isn't a trophy. ZoiQuest frames comparison as evidence to interpret — not a league table that declares a winner."
      points={[
        "Competitor, domain, brand and entity are distinct.",
        "A higher signal is not proof of cause or success.",
        "No ranking, endorsement or guaranteed outcome.",
      ]}
      image={`${IMG}/cohort-selection-not-scoreboard.webp`}
      alt="Two colleagues in suits reviewing a printed bar chart beside a laptop"
    />
  );
}

/** Section 5 — What it helps you answer (the questions a comparison raises) */
export function ComparisonQuestions() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="What it helps you answer"
      title="The questions a comparison raises"
      items={[
        {
          Icon: UsersIcon,
          title: "Who really competes?",
          text: "Scope a defensible peer set for the same intent.",
          image: `${IMG}/questions-who-really-competes.webp`,
          alt: "Two people fitting matching jigsaw pieces together",
        },
        {
          Icon: CompareIcon,
          title: "Where do we differ?",
          text: "See gaps by signal family, in context.",
          image: `${IMG}/questions-where-do-we-differ.webp`,
          alt: "Two businessmen facing each other over a backdrop of market charts",
        },
        {
          Icon: FileSearchIcon,
          title: "Observed or estimated?",
          text: "Know what's measured vs modeled.",
          image: `${IMG}/questions-observed-or-estimated.webp`,
          alt: "Hands holding a calculator over printed financial forms",
        },
        {
          Icon: ListOrderedIcon,
          title: "What's worth acting on?",
          text: "Prioritize strategically, beyond the scoreboard.",
          image: `${IMG}/questions-worth-acting-on.webp`,
          alt: "Hand ticking items on a handwritten checklist",
        },
      ]}
    />
  );
}

/** Section 7 — Compare like with like (what must match before a comparison holds) */
export function MustMatch() {
  return (
    <IconCardGrid
      eyebrow="Compare like with like"
      title="What must match before a comparison holds"
      intro={`If one of these differs across peers, the view shows "not comparable" rather than a misleading gap.`}
      items={[
        { Icon: DatabaseIcon, title: "Source family", text: "The same signal source on both sides." },
        { Icon: GlobeIcon, title: "Market", text: "Same country or region observed." },
        { Icon: TranslateIcon, title: "Language", text: "Query language kept separate from market." },
        { Icon: SearchIcon, title: "Surface", text: "The same search or answer surface in scope." },
        { Icon: ClockIcon, title: "Period", text: "Comparable windows, volatility disclosed." },
        { Icon: GaugeIcon, title: "Definition", text: "Shared, versioned metric definitions." },
      ]}
    />
  );
}

/** Section 8 — Know what you're reading (observations are not estimates) */
export function ObservationsNotEstimates() {
  return (
    <SplitFeature
      bg="tint"
      eyebrow="Know what you're reading"
      lines={["Observations are not", "estimates"]}
      intro="Some data points are directly observed; others are modeled where observation is incomplete. Treating an estimate as a fact is how competitive analysis goes wrong — so ZoiQuest labels which is which."
      points={[
        "Observed, estimated and forecast kept distinct.",
        "Sources, sample dates and denominators shown.",
        "Uncertainty travels with every figure.",
      ]}
      image={`${IMG}/observations-not-estimates.webp`}
      alt="Two colleagues studying charts pinned to a whiteboard"
    />
  );
}

/** Section 9 — What actually matters (beyond the scoreboard) */
export function BeyondScoreboard() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="What actually matters"
      lines={["Beyond the scoreboard"]}
      intro={`The point isn't who's "ahead" — it's which differences are worth acting on. ZoiQuest is designed to surface decision-relevant patterns and legitimate opportunity hypotheses, not a vanity ranking.`}
      points={[
        "Decision relevance over a raw leaderboard.",
        "Opportunity hypotheses to investigate, not copy.",
        "Evidence-led prioritization, with limits.",
      ]}
      image={`${IMG}/beyond-the-scoreboard.webp`}
      alt="Two colleagues discussing a dashboard on a large desktop monitor"
    />
  );
}

/** Section 10 — Situations this fits (scenarios teams run into) */
export function Scenarios() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="Situations this fits"
      title="Scenarios teams run into"
      items={[
        {
          Icon: TrendUpIcon,
          title: "A new entrant appears",
          text: "Scope them into a fair cohort before reacting.",
          image: `${IMG}/scenario-new-entrant.webp`,
          alt: "Team presenting sticky notes and charts on a whiteboard",
        },
        {
          Icon: PulseIcon,
          title: "We lost ground on a topic",
          text: "Compare the right peers on that intent.",
          image: `${IMG}/scenario-lost-ground-on-topic.webp`,
          alt: "Colleagues gathered around a phone at a meeting table",
        },
        {
          Icon: GlobeIcon,
          title: "Entering a new market",
          text: "See peers within that market's coverage.",
          image: `${IMG}/scenario-entering-new-market.webp`,
          alt: "Hands pointing at charts on a flip-chart board",
        },
        {
          Icon: BuildingIcon,
          title: `"How do we stack up?"`,
          text: "Answer with a defensible, scoped comparison.",
          image: `${IMG}/scenario-how-do-we-stack-up.webp`,
          alt: "Colleagues reviewing printed reports and a laptop at a desk",
        },
      ]}
    />
  );
}

/** Section 11 — The toolkit (capabilities behind this use case) */
export function Toolkit() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="The toolkit"
      title="The capabilities behind this use case"
      intro="Each a distinct capability — linked only when approved and live."
      items={[
        { Icon: CompareIcon, title: "Competitor Benchmarking", text: "Compare scoped cohorts fairly, in context.", href: "/competitor-benchmarking" },
        { Icon: SearchIcon, title: "SERP Analysis", text: "How a result page is built for a query." },
        { Icon: SparklesIcon, title: "AI Visibility", text: "Presence in AI answers, sampled.", href: "/ai-visibility" },
        { Icon: LinkIcon, title: "Backlink Intelligence", text: "Link and authority patterns.", href: "/backlink-intelligence" },
        { Icon: TrendUpIcon, title: "Market Demand", text: "Interest signals by territory and period." },
        { Icon: ListOrderedIcon, title: "Reports & Workflows", text: "Record the decision, reversibly.", href: "/reports-governed-workflows" },
      ]}
    />
  );
}

/** Section 12 — Who it's for (the people running the comparison) */
export function Audience() {
  return (
    <ImageCardGrid
      eyebrow="Who it's for"
      title="The people running the comparison"
      items={[
        {
          Icon: SearchIcon,
          title: "SEO & search leads",
          text: "Find the peers actually visible for your queries.",
          image: `${IMG}/audience-seo-search-leads.webp`,
          alt: "Search team pointing at dashboards on a large screen",
        },
        {
          Icon: ChartBarsIcon,
          title: "Market analysts",
          text: "Separate observations from estimates, with limits.",
          image: `${IMG}/audience-market-analysts.webp`,
          alt: "Analysts discussing donut charts on a desktop monitor",
        },
        {
          Icon: TrendUpIcon,
          title: "Growth leaders",
          text: "See what's strategically relevant, not a scoreboard.",
          image: `${IMG}/audience-growth-leaders.webp`,
          alt: "Executive inspecting figurines on a podium with a magnifying glass",
        },
        {
          Icon: BriefcaseIcon,
          title: "Agencies",
          text: "Keep client and competitor data cleanly separate.",
          image: `${IMG}/audience-agencies.webp`,
          alt: "Two consultants presenting charts on a whiteboard",
        },
      ]}
    />
  );
}
