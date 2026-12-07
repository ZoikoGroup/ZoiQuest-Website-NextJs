import { SparklesIcon } from "@/components/ai-visibility/icons";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { BuildingIcon, ClockIcon, PulseIcon } from "@/components/rank-tracking/icons";
import {
  BadgeCheckIcon,
  DatabaseIcon,
  FileEditIcon,
  GaugeIcon,
  GridIcon,
  LayersIcon,
  ListOrderedIcon,
  RouteIcon,
  ScanIcon,
  SearchIcon,
  TerminalIcon,
} from "@/components/technical-site-audits/icons";
import IconCardGrid from "./IconCardGrid";
import ImageCardGrid from "./ImageCardGrid";
import { WrenchIcon } from "./icons";

const IMG = "/images/audit-technical-seo";

/** Section 6 — What it helps you answer (the questions a technical audit raises) */
export function AuditQuestions() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="What it helps you answer"
      title="The questions a technical audit raises"
      items={[
        {
          Icon: ScanIcon,
          title: "Can it be reached?",
          text: "Check crawl access and fetch response.",
          image: `${IMG}/questions-can-it-be-reached.webp`,
          alt: "Analysts pointing at charts on a tablet and printed reports",
        },
        {
          Icon: DatabaseIcon,
          title: "Is it indexable?",
          text: "Read directives — without assuming indexed.",
          image: `${IMG}/questions-is-it-indexable.webp`,
          alt: "Team working around a desk with laptops and printed charts",
        },
        {
          Icon: GridIcon,
          title: "Does it render?",
          text: "See content available after rendering.",
          image: `${IMG}/questions-does-it-render.webp`,
          alt: "Laptop showing source code on a sunlit desk",
        },
        {
          Icon: ListOrderedIcon,
          title: "What do we fix first?",
          text: "Triage by impact, scope and confidence.",
          image: `${IMG}/questions-what-to-fix-first.webp`,
          alt: "Colleagues comparing charts on a tablet and paper reports",
        },
      ]}
    />
  );
}

/** Section 9 — Failure classes (where discovery usually breaks) */
export function FailureClasses() {
  return (
    <IconCardGrid
      eyebrow="Failure classes"
      title="Where discovery usually breaks"
      intro="Organized by class, so each finding routes to the right person."
      items={[
        { Icon: ScanIcon, title: "Crawl access", text: "Robots rules, blocked resources, reachability." },
        { Icon: DatabaseIcon, title: "Indexing directives", text: "noindex, canonical hints and conflicts." },
        { Icon: GridIcon, title: "Rendering", text: "Content and links available after rendering." },
        { Icon: RouteIcon, title: "Site architecture", text: "Redirect chains, sitemaps, internal links." },
        { Icon: GaugeIcon, title: "Performance", text: "Lab or field measurements, with context." },
        { Icon: LayersIcon, title: "Duplication", text: "Soft-404 and duplicate-template candidates." },
      ]}
    />
  );
}

/** Section 12 — Situations this fits (scenarios teams run into) */
export function Scenarios() {
  return (
    <ImageCardGrid
      bg="tint"
      eyebrow="Situations this fits"
      title="Scenarios teams run into"
      items={[
        {
          Icon: ScanIcon,
          title: "New pages won't appear",
          text: "Check crawl access and indexing directives first.",
          image: `${IMG}/scenario-new-pages-not-appearing.webp`,
          alt: "Laptop showing an SEO performance screen on a desk with notebooks",
        },
        {
          Icon: PulseIcon,
          title: "A migration dropped traffic",
          text: "Trace redirects, canonicals and lost URLs.",
          image: `${IMG}/scenario-migration-dropped-traffic.webp`,
          alt: "Team discussing bar charts and a tablet on a wooden table",
        },
        {
          Icon: GridIcon,
          title: "JS content seems missing",
          text: "Compare raw and rendered output.",
          image: `${IMG}/scenario-js-content-missing.webp`,
          alt: "Laptop with code on screen in a bright office",
        },
        {
          Icon: LayersIcon,
          title: "Duplicate parameter URLs",
          text: "Surface soft-404 and duplicate-template patterns.",
          image: `${IMG}/scenario-duplicate-parameter-urls.webp`,
          alt: "Many hands pointing at printed reports and devices on a table",
        },
      ]}
    />
  );
}

/** Section 13 — Evidence on every finding (what a finding has to carry) */
export function FindingAnatomy() {
  return (
    <IconCardGrid
      eyebrow="Evidence on every finding"
      title="What a finding has to carry"
      intro="So a developer can reproduce it — and a lead can trust it."
      items={[
        { Icon: LayersIcon, title: "Failure class", text: "Crawl, index, render, health or duplication." },
        { Icon: RouteIcon, title: "Affected scope", text: "Which URLs or sections it touches." },
        { Icon: BadgeCheckIcon, title: "Evidence type", text: "Observed, rule-inferred or engine verdict." },
        { Icon: GaugeIcon, title: "Confidence", text: "How certain the finding is." },
        { Icon: FileSearchIcon, title: "Verification step", text: "How to confirm it yourself." },
        { Icon: ClockIcon, title: "Observed at", text: "When it was seen; coverage-bound." },
      ]}
    />
  );
}

/** Section 17 — The toolkit (capabilities behind this use case) */
export function Toolkit() {
  return (
    <IconCardGrid
      bg="tint"
      eyebrow="The toolkit"
      title="The capabilities behind this use case"
      intro="Each a distinct capability — linked only when approved and live."
      items={[
        { Icon: WrenchIcon, title: "Technical Site Audits", text: "Crawl, index, rendering and health evidence.", href: "/technical-site-audits" },
        { Icon: SearchIcon, title: "SERP Analysis", text: "How a result page is built for a query." },
        { Icon: PulseIcon, title: "Rank Tracking", text: "Observed position movement over time.", href: "/rank-tracking" },
        { Icon: FileEditIcon, title: "Content Opportunities", text: "Turn a gap into a reviewable action.", href: "/content-opportunities" },
        { Icon: SparklesIcon, title: "AI Visibility", text: "Presence in AI answers, sampled.", href: "/ai-visibility" },
        { Icon: ListOrderedIcon, title: "Reports & Workflows", text: "Record the decision, reversibly.", href: "/reports-governed-workflows" },
      ]}
    />
  );
}

/** Section 18 — Who it's for (the people running the audit) */
export function Audience() {
  return (
    <ImageCardGrid
      eyebrow="Who it's for"
      title="The people running the audit"
      items={[
        {
          Icon: BuildingIcon,
          title: "Site owners",
          text: "Understand why discovery is breaking, plainly.",
          image: `${IMG}/audience-site-owners.webp`,
          alt: "Business owner in a suit standing with arms crossed",
        },
        {
          Icon: SearchIcon,
          title: "Technical SEO leads",
          text: "Triage by class, scope and confidence.",
          image: `${IMG}/audience-technical-seo-leads.webp`,
          alt: "SEO leads reviewing charts on a tablet and printed reports",
        },
        {
          Icon: TerminalIcon,
          title: "Developers",
          text: "Reproduce a finding from its evidence.",
          image: `${IMG}/audience-developers.webp`,
          alt: "Developer typing on a laptop showing a terminal",
        },
        {
          Icon: FileEditIcon,
          title: "Content editors",
          text: "See which issues affect important content.",
          image: `${IMG}/audience-content-editors.webp`,
          alt: "Editors discussing printed charts and a tablet at a table",
        },
      ]}
    />
  );
}
