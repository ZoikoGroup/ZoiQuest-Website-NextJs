import { Section } from "@/components/client-and-board-reports/ui";
import {
  CircleSlashIcon,
  FingerprintIcon,
  ScaleIcon,
  TargetIcon,
  UserCheckIcon,
} from "@/components/prioritize-content/icons";
import {
  ImageCardGrid,
  InfoCardGrid,
  SplitFeature,
  StackHead,
  StepRow,
} from "@/components/prioritize-content/ui";
import { IMG } from "./Hero";
import {
  AccessibilityIcon,
  AnchorIcon,
  EyeIcon,
  KeyboardIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  TapIcon,
  UnlinkIcon,
} from "./icons";

function SpecimenChip({ children, tone }: { children: React.ReactNode; tone: "before" | "after" }) {
  return (
    <span
      className={`inline-flex rounded-md px-3 py-1 text-xs font-bold uppercase leading-4 tracking-[0.6px] ${
        tone === "before" ? "bg-[#EEF3F3] text-[#51696B]" : "bg-[#DDF6F2] text-[#0C3B3E]"
      }`}
    >
      {children}
    </span>
  );
}

/** Synthetic before/after of a vague anchor rewritten into a meaningful one. */
function LinkSpecimen() {
  return (
    <figure className="rounded-[20px] border border-[#DCE8E8] bg-[#FAFCFC] p-[22px] shadow-[0_24px_48px_-32px_rgba(8,41,46,0.25)]">
      <SpecimenChip tone="before">Before</SpecimenChip>
      <div className="mt-3 rounded-xl border border-[#EFD3D3] bg-white px-[18px] py-4">
        <p className="text-sm leading-6 text-[#2B4A4D]">
          For more about our pricing options,
          <br className="hidden sm:block" /> you can{" "}
          <span className="text-[#C0504D] underline underline-offset-2">click here</span> to learn more.
        </p>
        <p className="mt-2 text-[11px] leading-4 text-[#D08A88]">
          Vague anchor · destination unclear · not in context
        </p>
      </div>

      <div className="mt-5">
        <SpecimenChip tone="after">After</SpecimenChip>
      </div>
      <div className="mt-3 rounded-xl border border-[#CDE6E2] bg-white px-[18px] py-4">
        <p className="text-sm leading-6 text-[#2B4A4D]">
          Compare our{" "}
          <span className="text-[#0A6B66] underline underline-offset-2">pricing plans</span> to find
          <br className="hidden sm:block" /> the tier that fits your team.
        </p>
        <p className="mt-2 text-[11px] leading-4 text-[#2BB3A5]">
          Meaningful anchor · in sentence context · genuine href
        </p>
      </div>

      <figcaption className="mt-5 text-center text-[11px] leading-4 text-[#A0B2B1]">
        Synthetic example · illustrative only
      </figcaption>
    </figure>
  );
}

/** Section 9 — Synthetic, clearly labeled (what a better link looks like) */
export function BetterLink() {
  return (
    <Section bg="tint">
      <SplitFeature
        imageFirst
        eyebrow="Synthetic, clearly labeled"
        lines={["What a better link looks", "like"]}
        intro={[
          "A specimen before-and-after — no real content. The change is",
          "about the reader: a meaningful anchor in sentence context,",
          "pointing at a genuine destination.",
        ]}
        points={[
          "Describe the destination, not “click here.”",
          "Keep the anchor inside a real sentence.",
          "Link once where it helps — repeats aren’t extra benefit.",
        ]}
        visual={<LinkSpecimen />}
      />
    </Section>
  );
}

/** Section 10 — People decide (human review and control) */
export function HumanReview() {
  return (
    <Section>
      <StackHead
        eyebrow="People decide"
        lines={["Human review and control"]}
        intro={[
          "A method can surface candidates, but an editor owns every change — with the ability",
          "to check, approve and undo.",
        ]}
      />
      <ImageCardGrid
        items={[
          {
            Icon: UserCheckIcon,
            title: "Editorial authorization",
            text: "A named editor approves each link before anything changes.",
            image: `${IMG}/review-editorial-authorization.webp`,
            alt: "A person holding an open laptop in a bright office",
          },
          {
            Icon: ShieldCheckIcon,
            title: "Quality assurance",
            text: "Each change is checked against the eligibility and purpose criteria.",
            image: `${IMG}/review-quality-assurance.webp`,
            alt: "A hand placing a sticky note in a grid of notes on a wall",
          },
          {
            Icon: RotateCcwIcon,
            title: "Rollback",
            text: "Any change can be reversed if it doesn’t serve readers.",
            image: `${IMG}/review-rollback.webp`,
            alt: "Columns of green code on a dark screen",
          },
          {
            Icon: FingerprintIcon,
            title: "Provenance",
            text: "Every suggestion links back to the observed evidence behind it.",
            image: `${IMG}/review-provenance.webp`,
            alt: "Hands typing on a laptop",
          },
        ]}
      />
    </Section>
  );
}

/** Section 11 — The craft of the anchor (anchor text, done with restraint) */
export function AnchorText() {
  return (
    <Section>
      <SplitFeature
        imageFirst
        eyebrow="The craft of the anchor"
        lines={["Anchor text, done with", "restraint"]}
        intro={[
          "The words in a link are a promise about where it goes. Good",
          "anchors are concise and descriptive; the failure modes are",
          "vagueness, over-optimization and repetition — and ZoiQuest is",
          "being designed to flag all three rather than reward them.",
        ]}
        points={[
          "Write concise words that describe the destination.",
          "Avoid vague text and keyword-stuffed anchors alike.",
          "Don’t repeat the same anchor to inflate perceived benefit.",
          "Judge each anchor in its surrounding sentence.",
        ]}
        image={`${IMG}/anchor-text-laptop.webp`}
        alt="A woman typing on a laptop she holds in one arm"
      />
    </Section>
  );
}

/** Section 12 — Honest about limits (what internal linking can't promise) */
export function Limits() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="Honest about limits"
        lines={["What internal linking can’t promise"]}
        intro={[
          "Clear boundaries keep the method trustworthy. These are the claims it refuses to",
          "make.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: CircleSlashIcon, title: "No ranking guarantee", text: "Linking supports discovery; it doesn’t guarantee rankings." },
          { Icon: CircleSlashIcon, title: "Crawl ≠ index", text: "Being crawlable is not the same as being indexed." },
          { Icon: CircleSlashIcon, title: "Duplicate ≠ benefit", text: "Repeated anchors to one page aren’t counted as extra value." },
          { Icon: CircleSlashIcon, title: "Sample ≠ census", text: "A partial crawl isn’t a complete picture of the site." },
          { Icon: CircleSlashIcon, title: "More ≠ better", text: "Adding links everywhere reduces clarity, not improves it." },
          { Icon: CircleSlashIcon, title: "No auto-insert", text: "Nothing is linked or published without editorial approval." },
        ]}
      />
    </Section>
  );
}

/** Section 13 — Restraint by design (link where it helps, not everywhere) */
export function Restraint() {
  return (
    <Section bg="dark">
      <StackHead
        dark
        eyebrow="Restraint by design"
        lines={["Link where it helps, not everywhere"]}
        intro={[
          "The goal is reader value, not link volume. These are the principles that keep",
          "recommendations useful.",
        ]}
      />
      <StepRow
        cols="4"
        steps={[
          { Icon: TargetIcon, mark: "A", title: "Reader first", text: "Suggest a link only where it genuinely helps the reader." },
          { Icon: ScaleIcon, mark: "B", title: "Relevance", text: "Connect pages by real topical relationship, not keyword match." },
          { Icon: UnlinkIcon, mark: "C", title: "Restraint", text: "Fewer, better links beat many weak ones." },
          { Icon: AccessibilityIcon, mark: "D", title: "Accessible", text: "Anchors make sense to keyboard and screen-reader users." },
        ]}
      />
    </Section>
  );
}

function BoundaryPanel({
  title,
  subtitle,
  items,
  highlight,
}: {
  title: string;
  subtitle: string;
  items: string[];
  highlight?: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#CDE6E2] bg-white p-[22px] sm:min-h-[294px]">
      <p className="text-lg font-bold leading-7 text-[#0C2E30]">{title}</p>
      <p className="text-sm leading-[22px] text-[#51696B]">{subtitle}</p>
      <ul className="mt-4 flex flex-col gap-2">
        {items.map((item) => (
          <li
            key={item}
            className={`rounded-lg px-3.5 py-2 text-[13px] leading-5 ${
              item === highlight ? "bg-[#E3F5F3] font-semibold text-[#0C2E30]" : "bg-[#F2F6F6] text-[#2B4A4D]"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

type Panel = { title: string; subtitle: string; items: string[]; highlight?: string };

/** ZoiQuest on the left; a separate, consented system on the right. */
export function BoundaryDiagram({
  left,
  right,
  caption,
}: {
  left: Panel;
  right: Panel;
  caption: string;
}) {
  return (
    <figure className="rounded-[24px] border border-[#DCE8E8] bg-[#FAFCFC] p-6 sm:p-8">
      <div className="grid items-center gap-4 sm:grid-cols-[1fr_72px_1fr]">
        <BoundaryPanel {...left} />
        <div className="flex flex-col items-center gap-1 text-[#00B5A6]" aria-hidden="true">
          <span className="text-xs font-bold leading-4 text-[#0C2E30]">consent</span>
          <svg viewBox="0 0 72 14" className="hidden h-3.5 w-[72px] sm:block" fill="none">
            <path d="M2 7h62" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
            <path d="m60 2 6 5-6 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 14 40" className="h-10 w-3.5 sm:hidden" fill="none">
            <path d="M7 2v30" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
            <path d="m2 28 5 6 5-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <BoundaryPanel {...right} />
      </div>
      <figcaption className="mx-auto mt-6 max-w-[320px] text-center text-xs leading-4 text-[#A0B2B1]">
        {caption}
      </figcaption>
    </figure>
  );
}

/** Section 14 — The boundary (ZoiQuest recommends; changes happen elsewhere) */
export function Boundary() {
  return (
    <Section>
      <SplitFeature
        eyebrow="The boundary"
        lines={["ZoiQuest recommends.", "Changes happen", "elsewhere."]}
        intro={[
          "Analyzing links and suggesting improvements is separate from",
          "editing a live site. Any change to your CMS, or any governed",
          "execution in ZoikoVertex, is a separate step with its own",
          "verified permissions.",
        ]}
        points={[
          "A recommendation is not a CMS edit.",
          "No automatic insertion or publication from this method.",
          "Any ZoikoVertex execution needs separate authorization.",
        ]}
        visual={
          <BoundaryDiagram
            left={{
              title: "ZoiQuest",
              subtitle: "Analyze & recommend",
              items: ["Map & validate links", "Recommend with evidence", "Editorial approval"],
              highlight: "Editorial approval",
            }}
            right={{
              title: "CMS / ZoikoVertex",
              subtitle: "Apply & publish",
              items: ["Separate system", "Verified permissions", "Human-approved change"],
            }}
            caption="Illustration only · a recommendation never edits a site on its own"
          />
        }
      />
    </Section>
  );
}

/** Section 15 — Links for everyone (anchors that work for every reader) */
export function Accessibility() {
  return (
    <Section bg="tint">
      <StackHead
        eyebrow="Links for everyone"
        lines={["Anchors that work for every reader"]}
        intro={[
          "A link is only useful if everyone can understand and reach it. Accessibility is a design",
          "criterion, not an afterthought.",
        ]}
      />
      <InfoCardGrid
        items={[
          { Icon: AnchorIcon, title: "Link purpose", text: "The anchor makes sense out of context, per WCAG 2.4.4." },
          { Icon: KeyboardIcon, title: "Keyboard", text: "Links are reachable and operable by keyboard alone." },
          { Icon: TapIcon, title: "Tap target", text: "Touch targets are large enough to use comfortably." },
          { Icon: EyeIcon, title: "Focus", text: "Clear focus treatment shows where a reader is." },
        ]}
      />
    </Section>
  );
}
