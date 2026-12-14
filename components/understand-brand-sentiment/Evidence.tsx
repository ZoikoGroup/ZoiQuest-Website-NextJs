import { Section } from "@/components/client-and-board-reports/ui";
import {
  CircleSlashIcon,
  FileSearchIcon,
  GitBranchIcon,
  GlobeIcon,
  HelpCircleIcon,
  LockIcon,
  TargetIcon,
  TimerIcon,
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
import { ShieldCheckIcon } from "@/components/improve-internal-links/icons";
import { IMG } from "./Hero";
import {
  AtSignIcon,
  BotIcon,
  FrownIcon,
  HalfCircleIcon,
  MehIcon,
  MessageCircleIcon,
  QuoteIcon,
  SmileIcon,
  UsersIcon,
} from "./icons";

/** Section 2 — The distinction that matters most (a mention is not an opinion) */
export function MentionNotOpinion() {
  return (
    <Section>
      <SplitFeature
        eyebrow="The distinction that matters most"
        lines={["A mention is not an", "opinion"]}
        intro={[
          "A brand name can appear in a sentence that holds no opinion",
          "at all. Understanding sentiment means separating the fact of",
          "being mentioned from an evaluative stance — and being honest",
          "about how much a sample can really tell you.",
        ]}
        points={[
          "Many mentions are factual, neutral or unrelated to any opinion.",
          "An AI citation is a reference, not an endorsement.",
          "Coverage is a sample of sources — never all customers.",
        ]}
        image={`${IMG}/mention-newspaper-reader.webp`}
        alt="A person on a bench reading a newspaper that hides their face"
      />
    </Section>
  );
}

/** Section 3 — The research path (define, qualify, classify, validate, act) */
export function ResearchPath() {
  return (
    <Section bg="dark" id="method">
      <StackHead
        dark
        eyebrow="The research path"
        lines={["Define, qualify, classify, validate, act"]}
        intro={[
          "A consistent sequence from a defined subject to a human-reviewed next step —",
          "explaining before asserting value.",
        ]}
      />
      <StepRow
        cols="5"
        steps={[
          { Icon: TargetIcon, mark: "01", title: "Define subject", text: "Resolve exactly which brand or entity is in scope." },
          { Icon: ShieldCheckIcon, mark: "02", title: "Qualify sources", text: "Confirm rights, channel, language and sample coverage." },
          { Icon: HalfCircleIcon, mark: "03", title: "Classify", text: "Label evidence type and evaluative stance, with uncertainty." },
          { Icon: FileSearchIcon, mark: "04", title: "Validate", text: "Check attribution, context and comparability before trusting it." },
          { Icon: UserCheckIcon, mark: "05", title: "Act", text: "A person decides the next step — no automatic action." },
        ]}
      />
    </Section>
  );
}

/** Section 4 — The label taxonomy (six labels — each one meaningful) */
export function LabelTaxonomy() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="The label taxonomy"
        lines={["Six labels — each one meaningful"]}
        intro={[
          "Forcing a binary distorts real discussion. Neutral, mixed, uncertain and unknown are",
          "first-class outcomes, not leftovers.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: SmileIcon, title: "Positive", text: "A clearly favorable evaluative stance about the brand." },
          { Icon: FrownIcon, title: "Negative", text: "A clearly unfavorable evaluative stance." },
          { Icon: MehIcon, title: "Neutral", text: "A mention with no evaluative opinion attached." },
          { Icon: HalfCircleIcon, title: "Mixed", text: "Both favorable and unfavorable views in one item." },
          { Icon: HelpCircleIcon, title: "Uncertain", text: "Context is ambiguous; a confident label isn’t warranted." },
          { Icon: CircleSlashIcon, title: "Unknown / no label", text: "Not enough signal to classify — and that’s shown honestly." },
        ]}
      />
    </Section>
  );
}

/** Section 5 — Evidence over a verdict (why there's no single sentiment score) */
export function NoSingleScore() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="Evidence over a verdict"
        lines={["Why there’s no single", "sentiment score"]}
        intro={[
          "One headline number hides every mixed and uncertain example",
          "behind it, and implies a precision the evidence can’t support.",
          "ZoiQuest is being designed to show a distribution with its",
          "sample denominator and method — so you can see what the",
          "label rests on.",
        ]}
        points={[
          "Prefer a distribution over a single black-box score.",
          "Always show the sample denominator and coverage.",
          "Confidence is a probability, not an objective truth.",
          "Show why an item got its label, not just the label.",
        ]}
        image={`${IMG}/no-single-score-tablet.webp`}
        alt="Hands holding a tablet showing a results chart"
      />
    </Section>
  );
}

/** Section 6 — Classify before you conclude (four kinds of evidence, kept apart) */
export function EvidenceKinds() {
  return (
    <Section>
      <StackHead
        eyebrow="Classify before you conclude"
        lines={["Four kinds of evidence, kept apart"]}
        intro={[
          "Treating these as equivalent is how false signals creep in. Each item is tagged by",
          "what kind of evidence it actually is.",
        ]}
      />
      <ImageCardGrid
        items={[
          {
            Icon: MessageCircleIcon,
            title: "Observed mention",
            text: "The brand appears — which is presence, not an opinion.",
            image: `${IMG}/evidence-observed-mention.webp`,
            alt: "A woman writing notes at a desk beside a laptop",
          },
          {
            Icon: QuoteIcon,
            title: "Explicit stance",
            text: "A person states a clear evaluative view in their own words.",
            image: `${IMG}/evidence-explicit-stance.webp`,
            alt: "A smiling man standing in an office",
          },
          {
            Icon: BotIcon,
            title: "Machine inference",
            text: "A model’s guess at stance — badged, with an abstention route.",
            image: `${IMG}/evidence-machine-inference.webp`,
            alt: "An open laptop on a white desk",
          },
          {
            Icon: AtSignIcon,
            title: "Quote attribution",
            text: "Author, quoted speaker and reported third party tracked apart.",
            image: `${IMG}/evidence-quote-attribution.webp`,
            alt: "A woman reading documents at a desk stacked with books",
          },
        ]}
      />
    </Section>
  );
}

/** Section 7 — What makes evidence usable (the rules every item carries) */
export function ItemRules() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="What makes evidence usable"
        lines={["The rules every item carries"]}
        intro={[
          "Before an item informs a view, it carries the context needed to read it honestly — and",
          "its uncertainty is surfaced early.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: LockIcon, title: "Rights", text: "Whether the source may be used and shown publicly." },
          { Icon: TimerIcon, title: "Timestamp", text: "When it was observed, against a fixed window." },
          { Icon: GlobeIcon, title: "Language", text: "The language, since classifier quality varies across them." },
          { Icon: UsersIcon, title: "Cohort", text: "The sample and segment it belongs to." },
          { Icon: GitBranchIcon, title: "Source method", text: "How the source was collected and the channel it came from." },
          { Icon: HelpCircleIcon, title: "Uncertainty", text: "What the evidence can’t show, stated up front." },
        ]}
      />
    </Section>
  );
}

/** Section 8 — The honest default (coverage is not reputation) */
export function HonestDefault() {
  return (
    <PhotoBanner
      image={`${IMG}/honest-default-team-whiteboard.webp`}
      minHeight="min-h-[441px]"
      eyebrow="The honest default"
      lines={["Coverage is not reputation."]}
      text={[
        "A small, rights-qualified source sample describes those sources — not universal",
        "public opinion. ZoiQuest is being built to show the sample it saw and where it",
        "stops, rather than imply it speaks for everyone.",
      ]}
    />
  );
}
