import { Section } from "@/components/client-and-board-reports/ui";
import {
  ActivityIcon,
  CalendarIcon,
  CircleSlashIcon,
  GitBranchIcon,
  GlobeIcon,
  HelpCircleIcon,
  LockIcon,
  MapIcon,
  ScaleIcon,
  TimerIcon,
} from "@/components/prioritize-content/icons";
import {
  ImageCardGrid,
  InfoCardGrid,
  SplitFeature,
  StackHead,
  StepRow,
} from "@/components/prioritize-content/ui";
import { EyeIcon, KeyboardIcon } from "@/components/improve-internal-links/icons";
import { HalfCircleIcon } from "@/components/understand-brand-sentiment/icons";
import { IMG } from "./Hero";
import { FilterIcon, LayersIcon, LineChartIcon } from "./icons";

/** Section 9 — What every series carries (the qualifiers behind each number) */
export function Qualifiers() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="What every series carries"
        lines={["The qualifiers behind each number"]}
        intro={[
          "Before a signal informs a plan, it carries the context needed to read it — and its",
          "uncertainty is surfaced, not buried.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: GitBranchIcon, title: "Source", text: "Which provider or property the signal came from." },
          { Icon: TimerIcon, title: "Period", text: "The exact window the series covers." },
          { Icon: MapIcon, title: "Location", text: "The place the interest was observed in." },
          { Icon: ScaleIcon, title: "Comparison basis", text: "What the index is normalized and compared against." },
          { Icon: LayersIcon, title: "Method version", text: "The sampling and classification version in use." },
          { Icon: HelpCircleIcon, title: "Uncertainty", text: "What the signal can’t establish, stated plainly." },
        ]}
      />
    </Section>
  );
}

/** Section 10 — Context changes everything (what a trend needs to be read honestly) */
export function TrendContext() {
  return (
    <Section>
      <StackHead
        eyebrow="Context changes everything"
        lines={["What a trend needs to be read honestly"]}
        intro={[
          "A curve means nothing without its frame. These qualifiers travel with every series so",
          "a rise or fall can be interpreted correctly.",
        ]}
      />
      <ImageCardGrid
        items={[
          {
            Icon: CalendarIcon,
            title: "Window & comparison",
            text: "The period and the basis the curve is scaled against.",
            image: `${IMG}/context-window-comparison.webp`,
            alt: "A woman working at a laptop in a meeting room",
          },
          {
            Icon: GlobeIcon,
            title: "Place & language",
            text: "Where and in what language the interest was observed.",
            image: `${IMG}/context-place-language.webp`,
            alt: "Language names floating over a blue network graphic",
          },
          {
            Icon: FilterIcon,
            title: "Sample & method",
            text: "How the data was sampled and classified, with its version.",
            image: `${IMG}/context-sample-method.webp`,
            alt: "A hand holding a phone calculator over a folder of papers",
          },
          {
            Icon: ActivityIcon,
            title: "Seasonality",
            text: "Whether a peak is a recurring season or real change.",
            image: `${IMG}/context-seasonality.webp`,
            alt: "Orange autumn leaves in sunlight",
          },
        ]}
      />
    </Section>
  );
}

/** Section 11 — Honest about limits (what demand signals can't tell you) */
export function Limits() {
  return (
    <Section>
      <StackHead
        eyebrow="Honest about limits"
        lines={["What demand signals can’t tell you"]}
        intro={[
          "Clear boundaries keep the reading trustworthy. These are the claims the method",
          "refuses to make.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: CircleSlashIcon, title: "Interest ≠ volume", text: "A relative index isn’t a count of people or searches." },
          { Icon: CircleSlashIcon, title: "Sample ≠ population", text: "Observed AI questions aren’t everyone’s questions." },
          { Icon: CircleSlashIcon, title: "Impressions ≠ market", text: "Owned-property data isn’t total category demand." },
          { Icon: CircleSlashIcon, title: "Season ≠ growth", text: "A recurring peak isn’t durable expansion." },
          { Icon: CircleSlashIcon, title: "Rise ≠ cause", text: "A topic climbing doesn’t prove what drove it." },
          { Icon: CircleSlashIcon, title: "Trend ≠ ranking", text: "A growing topic doesn’t guarantee a page will rank." },
        ]}
      />
    </Section>
  );
}

/** Section 12 — Handled responsibly (honest states, fair encoding, real consent) */
export function Responsibly() {
  return (
    <Section bg="dark">
      <StackHead
        dark
        eyebrow="Handled responsibly"
        lines={["Honest states, fair encoding, real consent"]}
        intro={[
          "How demand is presented matters as much as how it’s measured. These are design",
          "commitments for the proposed method.",
        ]}
      />
      <StepRow
        cols="4"
        steps={[
          { Icon: HelpCircleIcon, mark: "A", title: "No false zero", text: "Thin evidence shows “insufficient”, never a confident zero." },
          { Icon: GitBranchIcon, mark: "B", title: "Marked revisions", text: "Method and sampling changes are flagged, not smoothed away." },
          { Icon: HalfCircleIcon, mark: "C", title: "Not color-only", text: "Up and down carry text and shape, not just red and green." },
          { Icon: LockIcon, mark: "D", title: "Consent first", text: "First-party interest is used only under purpose and rights." },
        ]}
      />
    </Section>
  );
}

/** Section 13 — A classic misread (seasonality is not growth) */
export function SeasonalityNotGrowth() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="A classic misread"
        lines={["Seasonality is not growth"]}
        intro={[
          "A predictable yearly peak looks exactly like momentum if you",
          "ignore the calendar. Reading demand honestly means",
          "recognizing recurring patterns for what they are, rather than",
          "calling every rise a durable expansion.",
        ]}
        points={[
          "Recurring peaks are labeled as seasonal, not as growth.",
          "Year-over-year framing separates season from trend.",
          "An observed rise is not proof that anything caused it.",
          "Causality is never claimed from correlation alone.",
        ]}
        image={`${IMG}/seasonality-not-growth.webp`}
        alt="A woman working on a laptop while a colleague arranges sticky notes on a wall"
      />
    </Section>
  );
}

/** Section 14 — Readable by everyone (trends that don't depend on color) */
export function Accessibility() {
  return (
    <Section>
      <StackHead
        eyebrow="Readable by everyone"
        lines={["Trends that don’t depend on color"]}
        intro={[
          "Demand is usually shown as a chart. That alone excludes non-visual readers — so",
          "meaning is carried in text and structure too.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: HalfCircleIcon, title: "Not color-only", text: "Up and down never rely on red and green alone." },
          { Icon: LineChartIcon, title: "Text alternatives", text: "Every chart has the same facts available as text." },
          { Icon: KeyboardIcon, title: "Keyboard", text: "Controls and definitions are operable without a mouse." },
          { Icon: EyeIcon, title: "Reflow", text: "Prose stacks in order at 320px and 200% zoom, no side-scroll." },
        ]}
      />
    </Section>
  );
}
