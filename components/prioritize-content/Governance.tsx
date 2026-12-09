import { Section } from "@/components/client-and-board-reports/ui";
import {
  CalendarIcon,
  CircleSlashIcon,
  FileClockIcon,
  FingerprintIcon,
  GaugeIcon,
  HelpCircleIcon,
  RouteIcon,
  UserCheckIcon,
} from "./icons";
import { IMG, ImageCardGrid, InfoCardGrid, SplitFeature, StackHead, StepRow } from "./ui";

/** Section 9 — People decide, not scripts (human approval is the last step) */
export function HumanApproval() {
  return (
    <Section>
      <SplitFeature
        eyebrow="People decide, not scripts"
        lines={["Human approval is the last", "step"]}
        intro={[
          "A method can organize evidence, but a person owns the call.",
          "ZoiQuest is being designed so an editorial owner reviews and",
          "approves each decision — with hold, reject and revise always",
          "available, and nothing published on anyone’s behalf.",
        ]}
        points={[
          "A named editorial owner approves every decision.",
          "Hold, reject and revise are first-class outcomes.",
          "This public page establishes no automatic publishing.",
          "Any publishing elsewhere needs separate, verified permissions.",
        ]}
        image={`${IMG}/approval-digital-checkmark.webp`}
        alt="A man in a suit touching a glowing checkmark beside floating document icons"
      />
    </Section>
  );
}

/** Section 10 — After the decision (how you'd measure it honestly) */
export function MeasureHonestly() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="After the decision"
        lines={["How you’d measure it honestly"]}
        intro={[
          "Measurement is framed with the same honesty as the decision — baselines, review",
          "cadence and the caveats that keep a result in context.",
        ]}
      />
      <ImageCardGrid
        items={[
          {
            Icon: GaugeIcon,
            title: "Baseline",
            text: "Record where things stood before the work began.",
            image: `${IMG}/measure-baseline.webp`,
            alt: "A laptop showing marketing statistics on a desk",
          },
          {
            Icon: CalendarIcon,
            title: "Review cadence",
            text: "Set when a decision will be revisited, not just shipped.",
            image: `${IMG}/measure-review-cadence.webp`,
            alt: "Hands typing on a laptop showing a dashboard",
          },
          {
            Icon: HelpCircleIcon,
            title: "Outcome caveats",
            text: "State what a change can and cannot be credited for.",
            image: `${IMG}/measure-outcome-caveats.webp`,
            alt: "Hands typing on a laptop showing bar and pie charts",
          },
          {
            Icon: FingerprintIcon,
            title: "Revision trail",
            text: "Keep ownership, last-reviewed and the method link.",
            image: `${IMG}/measure-revision-trail.webp`,
            alt: "A laptop showing a document with charts",
          },
        ]}
      />
    </Section>
  );
}

/** Section 11 — The most common question (refresh, or create something new?) */
export function RefreshOrCreate() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="The most common question"
        lines={["Refresh, or create", "something new?"]}
        intro={[
          "The instinct is usually to make a new page. More often, the",
          "better answer is to improve what you already own — which is",
          "faster, preserves authority, and avoids competing with",
          "yourself.",
        ]}
        points={[
          "Update an owned page when it can be made genuinely better.",
          "Consolidate when two pages chase the same intent.",
          "Create only for a distinct need nothing owned answers.",
          "Overlap is judged by intent, not matching keywords.",
        ]}
        image={`${IMG}/refresh-or-create.webp`}
        alt="Two colleagues reviewing a tablet and a clipboard together"
      />
    </Section>
  );
}

/** Section 12 — Honest about limits (what this can — and can't — tell you) */
export function Limits() {
  return (
    <Section>
      <StackHead
        eyebrow="Honest about limits"
        lines={["What this can — and can’t — tell you"]}
        intro={[
          "Clear boundaries prevent overclaiming. These are the limits the method states up",
          "front.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: CircleSlashIcon, title: "Not a guarantee", text: "A priority is not a promise of ranking, traffic or revenue." },
          { Icon: CircleSlashIcon, title: "Volume ≠ value", text: "High search demand doesn’t mean a good audience fit." },
          { Icon: CircleSlashIcon, title: "Mention ≠ placement", text: "An AI mention isn’t evidence of guaranteed placement." },
          { Icon: CircleSlashIcon, title: "Sample ≠ census", text: "A sampled result isn’t a full picture of demand." },
          { Icon: CircleSlashIcon, title: "Estimate ≠ fact", text: "Modeled demand is labeled, never shown as certainty." },
          { Icon: CircleSlashIcon, title: "No auto-publish", text: "Explaining a method is not a shipped publishing engine." },
        ]}
      />
    </Section>
  );
}

/** Section 13 — Provenance & release (every decision keeps its trail) */
export function Provenance() {
  return (
    <Section bg="dark">
      <StackHead
        dark
        eyebrow="Provenance & release"
        lines={["Every decision keeps its trail"]}
        intro={[
          "Editorial work is attributable. These are design targets for keeping provenance intact",
          "from decision to release.",
        ]}
      />
      <StepRow
        cols="4"
        steps={[
          { Icon: UserCheckIcon, mark: "A", title: "CMS ownership", text: "A named owner for every page and decision." },
          { Icon: FileClockIcon, mark: "B", title: "Last reviewed", text: "When content was last checked, kept current." },
          { Icon: RouteIcon, mark: "C", title: "Method link", text: "Each decision links back to the method behind it." },
          { Icon: FingerprintIcon, mark: "D", title: "Release audit", text: "An auditable record of what changed, and when." },
        ]}
      />
    </Section>
  );
}
