import SplitFeature from "@/components/content-opportunities/SplitFeature";

const IMG = "/images/audit-technical-seo";

/** Section 2 — The task (why could important pages be hard to discover?) */
export function TheTask() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="The task"
      lines={["Why could important", "pages be hard to", "discover?"]}
      intro="When a page isn't showing up, the cause could sit anywhere along the chain from crawling to ranking. An audit's job is to find where it breaks with evidence — before anyone spends effort on the wrong fix."
      points={[
        "Locate where discovery actually breaks.",
        "Evidence first, with its limits in view.",
        "Fix the real cause, not a symptom.",
      ]}
      image={`${IMG}/task-pages-hard-to-discover.webp`}
      alt="Team gathered around a table pointing at a tablet and printed charts"
    />
  );
}

/** Section 4 — Read it honestly (a platform status is not a Google verdict) */
export function PlatformStatus() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Read it honestly"
      lines={["A platform status is not a", "Google verdict"]}
      intro="An HTTP status or a canonical annotation observed by any tool is evidence about your page — not proof of Google's chosen canonical or its index decision. ZoiQuest keeps the observation and the engine's verdict distinct."
      points={[
        "Observed status is not Google index state.",
        "A declared canonical is not the selected canonical.",
        "Crawlable is not indexed is not ranking.",
      ]}
      image={`${IMG}/platform-status-not-google-verdict.webp`}
      alt="Colleagues reviewing printed charts beside a laptop on a polished desk"
    />
  );
}

/** Section 8 — Diagnose before you build (the cost of fixing the wrong thing) */
export function CostOfWrongFix() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Diagnose before you build"
      lines={["The cost of fixing the", "wrong thing"]}
      intro="Rewriting content won't fix a crawl block, and a flawless page can't rank if it can't be reached. Spending a sprint on the wrong link in the chain is the most expensive mistake in technical SEO — so the audit's first job is to point at the real one."
      points={[
        "Confirm the cause before committing dev time.",
        "Route each finding to the team that owns it.",
        "Evidence a fix is warranted — and verifiable.",
      ]}
      image={`${IMG}/cost-of-fixing-wrong-thing.webp`}
      alt="Several hands pointing at a printed report among tablets and a calculator"
    />
  );
}

/** Section 10 — What the engine actually sees (rendering) */
export function Rendering() {
  return (
    <SplitFeature
      bg="white"
      eyebrow="What the engine actually sees"
      lines={["Rendering can change", "what's discoverable"]}
      intro="Content and links that only appear after JavaScript runs may or may not be available to an engine. An audit looks at the rendered page, not just the raw HTML — because what you ship and what gets seen can differ."
      points={[
        "Compare raw and rendered content.",
        "Spot links or text that only appear post-render.",
        "No assumption that every engine renders alike.",
      ]}
      image={`${IMG}/rendering-changes-discoverability.webp`}
      alt="Laptop showing source code on a desk beside a small plant"
    />
  );
}

/** Section 14 — Attention is finite (crawl budget, in plain terms) */
export function CrawlBudget() {
  return (
    <SplitFeature
      bg="white"
      imageSide="left"
      eyebrow="Attention is finite"
      lines={["Crawl budget, in plain", "terms"]}
      intro="Engines don't crawl everything, all the time. If low-value URLs soak up attention — endless parameters, redirect hops, thin duplicates — important pages can wait. An audit helps you see where attention is being wasted."
      points={[
        "Spot parameter and duplicate sprawl.",
        "Shorten redirect chains that cost hops.",
        "Framed as observation — never a guaranteed quota.",
      ]}
      image={`${IMG}/crawl-budget-plain-terms.webp`}
      alt="Team discussing bar charts and a tablet calculator on a wooden table"
    />
  );
}

/** Section 15 — Use case, not feature list (the whole journey) */
export function WholeJourney() {
  return (
    <SplitFeature
      bg="tint"
      imageSide="left"
      eyebrow="Use case, not feature list"
      lines={["The whole journey — not", "just the toolset"]}
      intro="The Platform page describes the Technical Site Audits capability. This use case walks the end-to-end task: from a discovery problem, through evidence and triage, to a verified fix you can defend."
      points={[
        "Starts from a real problem, not a feature.",
        "Ends with a prioritized, verifiable list.",
        "A human decides every fix.",
      ]}
      image={`${IMG}/whole-journey-not-toolset.webp`}
      alt="Colleagues pointing at charts on a clipboard during a review"
    />
  );
}

/** Section 16 — Make it actionable (from a finding to a dev-ready ticket) */
export function DevReadyTicket() {
  return (
    <SplitFeature
      bg="tint"
      eyebrow="Make it actionable"
      lines={["From a finding to a dev-", "ready ticket"]}
      intro="A finding is only useful if someone can act on it. Each one is designed to carry what a developer needs — the affected scope, the evidence, and a way to reproduce and verify — so it becomes a clear ticket, not a vague worry."
      points={[
        "Affected URLs and the exact signal observed.",
        "A reproduction and verification step.",
        "Priority with its reasoning, not a bare score.",
      ]}
      image={`${IMG}/finding-to-dev-ready-ticket.webp`}
      alt="Developer smiling at a desk with code on two monitors and a laptop"
    />
  );
}
