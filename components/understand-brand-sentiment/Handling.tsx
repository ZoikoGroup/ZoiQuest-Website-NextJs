import { Section } from "@/components/client-and-board-reports/ui";
import {
  CircleSlashIcon,
  ScaleIcon,
  UserCheckIcon,
} from "@/components/prioritize-content/icons";
import {
  ImageCardGrid,
  InfoCardGrid,
  SplitFeature,
  StackHead,
  StepRow,
} from "@/components/prioritize-content/ui";
import { EyeIcon, KeyboardIcon } from "@/components/improve-internal-links/icons";
import { BoundaryDiagram } from "@/components/improve-internal-links/Review";
import { IMG } from "./Hero";
import {
  BarChartIcon,
  BotIcon,
  EyeOffIcon,
  HalfCircleIcon,
  MessageCircleIcon,
  QuoteIcon,
  UsersIcon,
} from "./icons";

const DISTRIBUTION = [
  { label: "Positive", w: "49%", color: "bg-[#2E8B80]" },
  { label: "Neutral", w: "42%", color: "bg-[#9EBAB5]" },
  { label: "Mixed", w: "26%", color: "bg-[#D4B16A]" },
  { label: "Negative", w: "20%", color: "bg-[#B86E68]" },
  { label: "Uncertain", w: "13%", color: "bg-[#C9C2A6]" },
];

/** Specimen distribution: labelled bars with no real values. */
function DistributionSpecimen() {
  return (
    <figure className="rounded-[20px] border border-[#DCE8E8] bg-[#FAFCFC] p-[26px] shadow-[0_24px_48px_-32px_rgba(8,41,46,0.25)]">
      <p className="text-base font-bold leading-6 text-[#0C2E30]">Distribution, not a verdict</p>
      <p className="mt-0.5 text-[11px] leading-4 text-[#A0B2B1]">
        Specimen · illustrative proportions · n = sampled, partial coverage
      </p>
      <dl className="mt-5 flex flex-col gap-3">
        {DISTRIBUTION.map((d) => (
          <div key={d.label} className="grid grid-cols-[80px_1fr_28px] items-center gap-3 sm:grid-cols-[110px_1fr_28px]">
            <dt className="text-[13px] font-semibold leading-5 text-[#0C2E30]">{d.label}</dt>
            <dd className="h-3 overflow-hidden rounded-full bg-[#EEF3F3]">
              <span className={`block h-full rounded-full ${d.color}`} style={{ width: d.w }} />
            </dd>
            <dd className="text-[10px] leading-4 text-[#A0B2B1]">part</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 rounded-lg bg-[#EEF5F4] px-4 py-2.5 text-xs font-semibold leading-5 text-[#0C2E30]">
        Every band has a text label — never color alone (WCAG)
      </p>
      <figcaption className="mt-4 text-[10px] leading-4 text-[#A0B2B1]">
        Illustrative only · no real values · dissenting cases shown alongside
      </figcaption>
    </figure>
  );
}

/** Section 9 — Read it honestly (show the distribution, with its limits) */
export function Distribution() {
  return (
    <Section bg="tint">
      <SplitFeature
        imageFirst
        eyebrow="Read it honestly"
        lines={["Show the distribution,", "with its limits"]}
        intro={[
          "A specimen view — no real numbers. The point is to show the",
          "spread of stances against a stated sample, with accessible",
          "labels, rather than collapse it into a single figure.",
        ]}
        points={[
          "Text labels on every band — not color alone.",
          "The sample denominator sits next to the chart.",
          "Dissenting cases are shown, not filtered out.",
        ]}
        visual={<DistributionSpecimen />}
      />
    </Section>
  );
}

/** Section 10 — Attribution matters (whose voice is this, really?) */
export function WhoseVoice() {
  return (
    <Section>
      <StackHead
        eyebrow="Attribution matters"
        lines={["Whose voice is this, really?"]}
        intro={[
          "A sentence can report someone else’s view, or come from an incentivized source.",
          "Who is speaking changes what an item means.",
        ]}
      />
      <ImageCardGrid
        items={[
          {
            Icon: MessageCircleIcon,
            title: "The author",
            text: "The person actually writing or posting the content.",
            image: `${IMG}/voice-author.webp`,
            alt: "A man working on a laptop at a long desk",
          },
          {
            Icon: QuoteIcon,
            title: "A quoted speaker",
            text: "Someone the author quotes — a different voice entirely.",
            image: `${IMG}/voice-quoted-speaker.webp`,
            alt: "A man on a phone call at a laptop in an open office",
          },
          {
            Icon: UsersIcon,
            title: "A reported third party",
            text: "A view attributed to someone else, tracked separately.",
            image: `${IMG}/voice-reported-third-party.webp`,
            alt: "Two people shaking hands",
          },
          {
            Icon: BotIcon,
            title: "Bot or incentivized",
            text: "Automated or sponsored content that can skew a distribution.",
            image: `${IMG}/voice-bot-incentivized.webp`,
            alt: "People working at laptops in an office, one wearing a headset",
          },
        ]}
      />
    </Section>
  );
}

/** Section 11 — Getting the subject right (making sure it's actually about you) */
export function RightSubject() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="Getting the subject right"
        lines={["Making sure it’s actually", "about you"]}
        intro={[
          "Brand names share words with everyday language, and aliases",
          "abound. Attaching evidence to the wrong organization quietly",
          "corrupts everything downstream — so the subject has to be",
          "resolved before any stance is read.",
        ]}
        points={[
          "Resolve the canonical entity before classifying anything.",
          "Record alias sources and keep a manual-correction route.",
          "Ambiguous matches are held, not forced into the sample.",
          "Common-word brand names get extra scrutiny.",
        ]}
        image={`${IMG}/subject-entity-laptop.webp`}
        alt="A woman working on a laptop in a glass-walled office"
      />
    </Section>
  );
}

/** Section 12 — Honest about limits (what sentiment can't tell you) */
export function Limits() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="Honest about limits"
        lines={["What sentiment can’t tell you"]}
        intro={[
          "Clear boundaries keep the reading trustworthy. These are the claims the method",
          "refuses to make.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: CircleSlashIcon, title: "Mention ≠ opinion", text: "Being named isn’t an evaluative stance." },
          { Icon: CircleSlashIcon, title: "Citation ≠ endorsement", text: "An AI citation isn’t approval or satisfaction." },
          { Icon: CircleSlashIcon, title: "Coverage ≠ reputation", text: "A sample of sources isn’t all of public opinion." },
          { Icon: CircleSlashIcon, title: "Confidence ≠ truth", text: "A probability isn’t objective certainty." },
          { Icon: CircleSlashIcon, title: "Sarcasm is hard", text: "Context-dependent language can be genuinely ambiguous." },
          { Icon: CircleSlashIcon, title: "Cross-locale caution", text: "Languages and channels aren’t freely comparable." },
        ]}
      />
    </Section>
  );
}

/** Section 13 — Handled responsibly (privacy, fairness and human judgment) */
export function Responsibly() {
  return (
    <Section bg="dark">
      <StackHead
        dark
        eyebrow="Handled responsibly"
        lines={["Privacy, fairness and human judgment"]}
        intro={[
          "How sentiment is handled matters as much as how it’s measured. These are design",
          "commitments for the proposed method.",
        ]}
      />
      <StepRow
        cols="4"
        steps={[
          { Icon: EyeOffIcon, mark: "A", title: "Redact personal data", text: "Names, contacts and sensitive details are removed from excerpts." },
          { Icon: HalfCircleIcon, mark: "B", title: "Show dissent", text: "Counter-examples appear alongside favorable ones, avoiding bias." },
          { Icon: UserCheckIcon, mark: "C", title: "Human before action", text: "No machine label triggers a public response on its own." },
          { Icon: ScaleIcon, mark: "D", title: "Fair benchmarks", text: "Peers are compared only when the cohort truly aligns." },
        ]}
      />
    </Section>
  );
}

/** Section 14 — The boundary (ZoiQuest observes; responding is a separate step) */
export function Boundary() {
  return (
    <Section>
      <SplitFeature
        eyebrow="The boundary"
        lines={["ZoiQuest observes.", "Responding is a separate", "step."]}
        intro={[
          "Understanding sentiment is an evidence and interpretation",
          "activity. Any response, outreach or governed action belongs to",
          "a separate product and permission set — always human-",
          "approved and privacy-respecting.",
        ]}
        points={[
          "Insight is not an automatic reply or action.",
          "Any response policy is human-reviewed and privacy-safe.",
          "ZoikoVertex execution needs its own verified authorization.",
        ]}
        visual={
          <BoundaryDiagram
            left={{
              title: "ZoiQuest",
              subtitle: "Observe & interpret",
              items: ["Qualify sources", "Label with evidence", "Human review"],
              highlight: "Human review",
            }}
            right={{
              title: "Response / ZoikoVertex",
              subtitle: "Separate product",
              items: ["Own permission set", "Privacy-safe policy", "Human-approved action"],
            }}
            caption="Illustration only · a sentiment label never triggers a response on its own"
          />
        }
      />
    </Section>
  );
}

/** Section 15 — Readable by everyone (charts and labels that don't exclude) */
export function Accessibility() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="Readable by everyone"
        lines={["Charts and labels that don’t exclude"]}
        intro={[
          "Sentiment is often shown as color. That alone fails non-visual readers — so the",
          "design carries meaning in text too.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: HalfCircleIcon, title: "Not hue-only", text: "Positive and negative never rely on color alone." },
          { Icon: BarChartIcon, title: "Text alternatives", text: "Every chart has the same facts available as text." },
          { Icon: KeyboardIcon, title: "Keyboard", text: "Definitions and chips are operable without a mouse." },
          { Icon: EyeIcon, title: "Focus & reflow", text: "Content stacks in order at 320px and 200% zoom." },
        ]}
      />
    </Section>
  );
}
