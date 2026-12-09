import { Section } from "@/components/client-and-board-reports/ui";
import {
  ActivityIcon,
  BanIcon,
  CopyIcon,
  DatabaseIcon,
  FileIcon,
  FilePlusIcon,
  FileSearchIcon,
  GitBranchIcon,
  GlobeIcon,
  HelpCircleIcon,
  LockIcon,
  MapIcon,
  PauseIcon,
  PencilIcon,
  ScaleIcon,
  TargetIcon,
  TimerIcon,
  UserCheckIcon,
} from "./icons";
import { IMG, ImageCardGrid, PhotoBanner, InfoCardGrid, SplitFeature, StackHead, StepRow } from "./ui";

/** Section 2 — The task (more to make than time to make it) */
export function TheTask() {
  return (
    <Section>
      <SplitFeature
        eyebrow="The task"
        lines={["More to make than time to", "make it"]}
        intro={[
          "Every content team has more possible work than capacity. The",
          "hard part isn’t ideas — it’s choosing which existing or new work",
          "will actually serve a documented audience need, within real",
          "limits of time, budget and evidence.",
        ]}
        points={[
          "Start from a documented audience need, not a trend.",
          "Weigh existing coverage before producing anything new.",
          "Respect the evidence you have — and its limits.",
        ]}
        image={`${IMG}/task-tablet-checklist.webp`}
        alt="A hand tapping a checklist on a tablet while a colleague takes notes"
      />
    </Section>
  );
}

/** Section 3 — The decision taxonomy (five outcome classes) */
export function DecisionTaxonomy() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="The decision taxonomy"
        lines={["Five outcome classes — no forced score"]}
        intro={[
          "Prioritization ends in a decision, not a number. Each piece of work resolves to one of",
          "five plain-language outcomes, with the condition that justifies it.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: PencilIcon, title: "Update", text: "Improve an owned page that already serves the need but can be better." },
          { Icon: CopyIcon, title: "Consolidate", text: "Merge overlapping pages that answer the same intent." },
          { Icon: FilePlusIcon, title: "Create", text: "Build new content only for a genuinely distinct, unmet need." },
          { Icon: ActivityIcon, title: "Monitor", text: "Watch a signal that isn’t yet strong enough to act on." },
          { Icon: PauseIcon, title: "Hold", text: "Pause when evidence is missing or not comparable." },
          { Icon: BanIcon, title: "No score, no rank", text: "Outcomes are reasoned decisions, never a fabricated priority number." },
        ]}
      />
    </Section>
  );
}

/** Section 4 — The method (identify, review, verify, decide, approve) */
export function Method() {
  return (
    <Section bg="dark" id="method">
      <StackHead
        dark
        eyebrow="The method"
        lines={["Identify, review, verify, decide, approve"]}
        intro={[
          "A consistent, inspectable sequence from a question to an approved decision — the",
          "same order on every screen.",
        ]}
      />
      <StepRow
        cols="5"
        steps={[
          { Icon: TargetIcon, mark: "01", title: "Identify need", text: "Start from a documented audience question or task worth serving." },
          { Icon: FileIcon, mark: "02", title: "Review coverage", text: "Check whether a useful owned page already answers it." },
          { Icon: FileSearchIcon, mark: "03", title: "Verify evidence", text: "Confirm source, rights, freshness and comparability." },
          { Icon: ScaleIcon, mark: "04", title: "Decide", text: "Map the opportunity to update, consolidate, create, monitor or hold." },
          { Icon: UserCheckIcon, mark: "05", title: "Approve", text: "An editorial owner signs off — nothing publishes automatically." },
        ]}
      />
    </Section>
  );
}

/** Section 5 — Evidence over scores (why there's no magic priority number) */
export function EvidenceOverScores() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="Evidence over scores"
        lines={["Why there’s no magic", "priority number"]}
        intro={[
          "A single “opportunity score” looks decisive but hides its own",
          "assumptions — and implies a certainty the data can’t support.",
          "ZoiQuest is being designed to show the reasoning and its limits",
          "instead of a number that pretends to settle the question.",
        ]}
        points={[
          "No score, rank or weight without a documented, approved method.",
          "Estimated demand alone never proves relevance or impact.",
          "No countdowns, invented ROI or manufactured urgency.",
          "Every decision exposes the evidence behind it.",
        ]}
        image={`${IMG}/evidence-tablet-schedule.webp`}
        alt="Hands holding a tablet showing a project schedule chart"
      />
    </Section>
  );
}

/** Section 6 — What goes in (the inputs a decision rests on) */
export function Inputs() {
  return (
    <Section>
      <StackHead
        eyebrow="What goes in"
        lines={["The inputs a decision rests on"]}
        intro={[
          "A prioritization is only as sound as what informs it. These inputs are defined up front",
          "and kept distinct — never blurred into one score.",
        ]}
      />
      <ImageCardGrid
        items={[
          {
            Icon: TargetIcon,
            title: "Audience need",
            text: "A documented question or task, with the people it serves.",
            image: `${IMG}/input-audience-need.webp`,
            alt: "An audience applauding at an event",
          },
          {
            Icon: GlobeIcon,
            title: "Territory & language",
            text: "Market, country and language kept separate from data rights.",
            image: `${IMG}/input-territory-language.webp`,
            alt: "A laptop showing a street map",
          },
          {
            Icon: FileIcon,
            title: "Existing inventory",
            text: "The owned pages that already cover — or overlap — the need.",
            image: `${IMG}/input-existing-inventory.webp`,
            alt: "Two people working at laptops across a desk",
          },
          {
            Icon: DatabaseIcon,
            title: "Permitted data",
            text: "Only rights-cleared evidence, with its coverage disclosed.",
            image: `${IMG}/input-permitted-data.webp`,
            alt: "A laptop showing charts and a world map",
          },
        ]}
      />
    </Section>
  );
}

/** Section 7 — What makes evidence usable (evidence conditions) */
export function EvidenceConditions() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="What makes evidence usable"
        lines={["Evidence conditions, stated plainly"]}
        intro={[
          "Before evidence informs a decision, it has to clear a few conditions — and where it",
          "doesn’t, the decision is held rather than forced.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: GitBranchIcon, title: "Source", text: "Where a signal came from, and its provider." },
          { Icon: LockIcon, title: "Rights", text: "Whether a field may be used and publicly shown." },
          { Icon: TimerIcon, title: "Freshness", text: "When it was observed, against a freshness policy." },
          { Icon: MapIcon, title: "Coverage", text: "What the sample does — and doesn’t — include." },
          { Icon: ScaleIcon, title: "Comparability", text: "Whether two things can be compared like for like." },
          { Icon: HelpCircleIcon, title: "Uncertainty", text: "What the evidence cannot show, said out loud." },
        ]}
      />
    </Section>
  );
}

/** Section 8 — The honest default (when the evidence can't support a call) */
export function HonestDefault() {
  return (
    <PhotoBanner
      image={`${IMG}/honest-default-tablet.webp`}
      eyebrow="The honest default"
      lines={["When the evidence can’t support", "a call, we hold it."]}
      text={[
        "A held decision is a safe, legible outcome — not a failure. ZoiQuest is being built",
        "to record the limitation and wait for rights-qualified, comparable evidence",
        "rather than invent a priority.",
      ]}
    />
  );
}
