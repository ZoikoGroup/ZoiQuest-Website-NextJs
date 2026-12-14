import { Section } from "@/components/client-and-board-reports/ui";
import {
  FileIcon,
  GitBranchIcon,
  GlobeIcon,
  HelpCircleIcon,
  LockIcon,
  PencilIcon,
  UserCheckIcon,
} from "@/components/prioritize-content/icons";
import {
  InfoCardGrid,
  PhotoBanner,
  SplitFeature,
  StackHead,
  StepRow,
} from "@/components/prioritize-content/ui";
import { IMG } from "./Hero";
import {
  AnchorIcon,
  BreadcrumbIcon,
  EyeIcon,
  LinkIcon,
  ListChecksIcon,
  NodesIcon,
  ShieldCheckIcon,
  SignpostIcon,
  SplitIcon,
} from "./icons";

/** Section 2 — The task (good pages readers never reach) */
export function TheTask() {
  return (
    <Section>
      <SplitFeature
        eyebrow="The task"
        lines={["Good pages readers never", "reach"]}
        intro={[
          "Strong content fails quietly when nothing links to it, when the",
          "paths between related pages are weak, or when the anchor",
          "text gives no clue where it leads. Improving internal links is",
          "about fixing those gaps with evidence — not adding links",
          "everywhere.",
        ]}
        points={[
          "Orphaned pages that nothing contextual points to.",
          "Weak paths between genuinely related content.",
          "Vague or misleading anchors like “click here.”",
        ]}
        image={`${IMG}/task-designer-at-desk.webp`}
        alt="A man working at a desktop computer in a busy open-plan office"
      />
    </Section>
  );
}

/** Section 3 — The method (map, validate, recommend, approve) */
export function Method() {
  return (
    <Section bg="dark" id="method">
      <StackHead
        dark
        eyebrow="The method"
        lines={["Map, validate, recommend, approve"]}
        intro={[
          "A consistent four-step sequence from the links you have to the changes a person",
          "approves — the same order on every screen.",
        ]}
      />
      <StepRow
        cols="4"
        steps={[
          { Icon: NodesIcon, mark: "01", title: "Map", text: "Observe existing pages and the links between them, within a stated sample." },
          { Icon: ShieldCheckIcon, mark: "02", title: "Validate", text: "Check each candidate is a real, reachable, canonical, crawlable target." },
          { Icon: LinkIcon, mark: "03", title: "Recommend", text: "Suggest where a link genuinely helps a reader, with meaningful anchor text." },
          { Icon: UserCheckIcon, mark: "04", title: "Approve", text: "An editor reviews and authorizes — nothing is inserted automatically." },
        ]}
      />
    </Section>
  );
}

/** Section 4 — The link-type taxonomy (not every link plays the same role) */
export function LinkTypes() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="The link-type taxonomy"
        lines={["Not every link plays the same role"]}
        intro={[
          "Before deciding anything, each link is classified by the job it does. Treating them all",
          "alike is how linking goes wrong.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: PencilIcon, title: "Editorial", text: "In-context links inside the body that help a reader go deeper." },
          { Icon: SignpostIcon, title: "Navigation", text: "Menus and structural links that orient across the site." },
          { Icon: BreadcrumbIcon, title: "Breadcrumbs", text: "Positional links that show where a page sits in the hierarchy." },
          { Icon: FileIcon, title: "Related content", text: "Curated links between genuinely related pages." },
          { Icon: ListChecksIcon, title: "Utility", text: "Footer, legal and support links from the approved manifest." },
          { Icon: SplitIcon, title: "Role before decision", text: "Placement type is classified first, so each link is judged fairly." },
        ]}
      />
    </Section>
  );
}

/** Section 5 — A crucial distinction (crawlable is not the same as clickable) */
export function Crawlable() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="A crucial distinction"
        lines={["Crawlable is not the same", "as clickable"]}
        intro={[
          "A widget a person can click isn’t always a link a browser or",
          "search crawler can follow. ZoiQuest is being built to look for",
          "genuine, crawlable anchors with a real destination — not script-",
          "driven controls that look like links but can’t be discovered.",
        ]}
        points={[
          "Every recommended link is a genuine <a href> control.",
          "A clickable widget is not assumed to be discoverable.",
          "Crawl directives and indexing outcomes are kept distinct.",
          "The browser and the crawler are both considered.",
        ]}
        image={`${IMG}/crawlable-laptop-stand.webp`}
        alt="A laptop on a stand showing a dashboard, on a desk by a bright window"
      />
    </Section>
  );
}

/** Section 6 — Before a link is suggested (the eligibility checklist) */
export function Eligibility() {
  return (
    <Section>
      <StackHead
        eyebrow="Before a link is suggested"
        lines={["The eligibility checklist"]}
        intro={[
          "A candidate link only becomes a recommendation once it clears a few plain",
          "conditions — and where it fails, the reason is shown.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: GlobeIcon, title: "HTTP target", text: "The destination returns a healthy status, not an error." },
          { Icon: GitBranchIcon, title: "Canonical", text: "The final canonical URL is resolved before suggesting." },
          { Icon: LockIcon, title: "Access", text: "The target is reachable and not blocked from crawling." },
          { Icon: AnchorIcon, title: "Link purpose", text: "A meaningful anchor describes the destination in context." },
          { Icon: ShieldCheckIcon, title: "Readable verdict", text: "Pass or fail is explained — no deceptive fabricated state." },
          { Icon: GlobeIcon, title: "Locale", text: "Language and territory match, with alternates considered." },
        ]}
      />
    </Section>
  );
}

/** Section 7 — Honest about what we saw (observed, inferred, or not in the sample) */
export function EvidenceLabels() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="Honest about what we saw"
        lines={["Observed, inferred, or simply not in the sample"]}
        intro={[
          "Evidence is labeled by how it was obtained. A URL missing from a partial crawl is not",
          "a proven orphan — it’s just not in the sample.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: EyeIcon, title: "Observed", text: "Directly seen in the sampled links, with its source." },
          { Icon: GitBranchIcon, title: "Inference", text: "Reasoned from observed evidence, and labeled as such." },
          { Icon: HelpCircleIcon, title: "Not in sample", text: "Not observed in the crawl — coverage shown as partial." },
          { Icon: LockIcon, title: "Restricted or stale", text: "Blocked, out of date or not comparable — stated plainly." },
        ]}
      />
    </Section>
  );
}

/** Section 8 — The honest default ("orphaned" only means "not in our sample") */
export function HonestDefault() {
  return (
    <PhotoBanner
      image={`${IMG}/honest-default-dashboard.webp`}
      minHeight="min-h-[516px]"
      eyebrow="The honest default"
      lines={["“Orphaned” only means “not in", "our sample.”"]}
      text={[
        "A URL absent from an incomplete crawl isn’t automatically an orphan. ZoiQuest",
        "is being designed to say “not observed in sampled links” and show how",
        "complete the coverage is — rather than make a definitive gap claim it can’t",
        "support.",
      ]}
    />
  );
}
