import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { Eyebrow } from "@/components/rank-tracking/ui";
import { H2_FIT, H2_FIT_DARK } from "@/components/content-opportunities/ui";
import { LandmarkIcon, UsersIcon } from "./icons";
import {
  Bar,
  IconTile,
  IllustrativePill,
  IMG,
  INTRO,
  Lines,
  Section,
  SectionHead,
  Stamp,
  Tag,
} from "./ui";

/** Section 2 — Two audiences (one body of evidence, two ways to read it) */
export function TwoAudiences() {
  const cards = [
    {
      dark: false,
      Icon: UsersIcon,
      title: "Client reporting",
      text: "Operational detail and accountability: what changed, which issues remain open, who owns each next action and when it is reviewed.",
      tags: ["Scope", "Actions", "Owners"],
      image: `${IMG}/audience-client-reporting.webp`,
      alt: "A team gathered around a monitor, one person pointing at the screen",
    },
    {
      dark: true,
      Icon: LandmarkIcon,
      title: "Board reporting",
      text: "Material changes and explicit decisions: a concise narrative, a few defined KPIs, risks, and one named owner for each decision ask.",
      tags: ["Decisions", "Risks", "Appendix"],
      image: `${IMG}/audience-board-reporting.webp`,
      alt: "A woman holding a clipboard beside a wall of printed charts",
    },
  ];

  return (
    <Section bg="white">
      <SectionHead
        eyebrow="Two audiences"
        lines={["One body of evidence,", "two ways to read it"]}
        intro={[
          "Neither audience implies that real accounts exist. They",
          "describe the shape each report should take.",
        ]}
      />
      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 100} className="h-full">
            <article
              className={`flex h-full flex-col overflow-hidden rounded-[24px] border ${
                c.dark ? "border-[#14363A] bg-[#14363A]" : "border-[#DCE8E8] bg-white"
              }`}
            >
              <div className="relative h-[220px] sm:h-[260px]">
                <Image src={c.image} alt={c.alt} fill sizes="(max-width: 1024px) 100vw, 608px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-8">
                <IconTile Icon={c.Icon} />
                <h3 className={`text-xl font-bold leading-7 ${c.dark ? "text-white" : "text-[#0C2E30]"}`}>
                  {c.title}
                </h3>
                <p className={`text-[15px] leading-6 ${c.dark ? "text-[#CFE7E4]" : "text-[#51696B]"}`}>
                  {c.text}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-1">
                  {c.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const ANATOMY = [
  {
    label: "01 Scope",
    client: "Client, workspace, brand, markets, period and data maturity.",
    board: "Legal entity, reporting date, audience and confidentiality.",
  },
  {
    label: "02 Reading",
    client: "Narrative of relevant changes and open investigations.",
    board: "Decision highlights, key risks and confidence limits.",
  },
  {
    label: "03 Metrics",
    client: "Source-scoped tables with chart alternatives.",
    board: "A limited set of material KPIs with visible caveats.",
  },
  {
    label: "04 Meaning",
    client: "Comparison eligibility, method changes, competing hypotheses.",
    board: "Uncertainty and implications, with no unsupported causal claim.",
  },
  {
    label: "05 Action",
    client: "Prioritised actions with owners and review dates.",
    board: "Decision required, options, recommendation and owner.",
  },
  {
    label: "06 Evidence",
    client: "Source links, rights, timestamps, exclusions, method version.",
    board: "Concise footnotes and a protected technical appendix.",
  },
  {
    label: "07 Controls",
    client: "Reviewer approvals, permissions, retention, corrections.",
    board: "Issuer, approval date, distribution class, superseded notice.",
  },
];

/** Section 3 — Report anatomy (seven parts, in the same order every time) */
export function ReportAnatomy() {
  return (
    <Section bg="tint">
      <SectionHead
        layout="center"
        eyebrow="Report anatomy"
        lines={["Seven parts, in the same order every time"]}
        intro="The order stays fixed. The density and the depth change with the reader."
      />

      <Reveal delay={100}>
        <div className="mt-12 lg:mt-16">
          <div className="mb-4 hidden grid-cols-[1fr_208px_1fr] lg:grid">
            <p className="text-base font-bold text-[#0A6B66]">Client report</p>
            <span />
            <p className="text-right text-base font-bold text-[#0A6B66]">Board brief</p>
          </div>

          <ol className="relative flex flex-col gap-3">
            {/* Centre spine (desktop only) */}
            <span
              aria-hidden="true"
              className="absolute -bottom-3 -top-3 left-1/2 hidden w-px -translate-x-1/2 bg-[#00C8B8] lg:block"
            />
            {ANATOMY.map((row) => (
              <li
                key={row.label}
                className="relative grid gap-2 lg:grid-cols-[1fr_208px_1fr] lg:items-center lg:gap-0"
              >
                <span className="order-first mx-auto mt-4 inline-flex rounded-full bg-[#00C8B8] px-3 py-1 text-[13px] font-bold leading-5 text-[#07332F] lg:order-none lg:col-start-2 lg:row-start-1 lg:mt-0">
                  {row.label}
                </span>
                <p className="rounded-2xl border border-[#DCE8E8] bg-white px-6 py-[18px] text-[15px] leading-6 text-[#3E5A5D] lg:col-start-1 lg:row-start-1">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-[1px] text-[#0A6B66] lg:hidden">
                    Client report
                  </span>
                  {row.client}
                </p>
                <p className="rounded-2xl bg-[#14363A] px-6 py-[18px] text-[15px] leading-6 text-white lg:col-start-3 lg:row-start-1">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-[1px] text-[#8FE0D6] lg:hidden">
                    Board brief
                  </span>
                  {row.board}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}

/** Section 4 — Board brief anatomy (a brief a board can read in one sitting) */
export function BoardBrief() {
  const items = [
    { title: "Executive narrative", text: "What materially changed, in plain words." },
    { title: "Priorities", text: "The few items that deserve attention first." },
    { title: "Risks and limits", text: "Uncertainty and confidence stated openly." },
    { title: "Decision ask", text: "Options, a recommendation and one accountable owner." },
  ];

  return (
    <Section bg="tint">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-last lg:order-first">
          <div className="relative aspect-[588/640] w-full overflow-hidden rounded-[24px] shadow-[0_32px_64px_-28px_rgba(8,41,46,0.4)] lg:rounded-[32px]">
            <Image
              src={`${IMG}/board-brief-reviewing-document.webp`}
              alt="Two people at a table, one pointing to a line on a printed form"
              fill
              sizes="(max-width: 1024px) 100vw, 588px"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div className="flex flex-col gap-8">
          <Reveal>
            <div className="flex flex-col gap-4">
              <Eyebrow>Board brief anatomy</Eyebrow>
              <SplitText
                as="h2"
                lines={["A brief a board can read in", "one sitting"]}
                className={H2_FIT}
              />
              <p className={`${INTRO} text-[#51696B]`}>
                <Lines
                  text={[
                    "Board-level language, kept bounded. It supports a decision",
                    "and does not promise an outcome.",
                  ]}
                />
              </p>
            </div>
          </Reveal>
          <div className="flex flex-col gap-3">
            {items.map((it, i) => (
              <Reveal key={it.title} delay={120 + i * 60}>
                <div className="rounded-2xl border border-[#DCE8E8] bg-white px-6 py-5">
                  <p className="text-lg font-bold leading-7 text-[#0C2E30]">{it.title}</p>
                  <p className="text-[15px] leading-6 text-[#51696B]">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function SpecimenCard({
  title,
  footer,
  children,
}: {
  title: string;
  footer: string;
  children: React.ReactNode;
}) {
  return (
    <article className="relative flex h-full min-h-[424px] flex-col rounded-[24px] border border-[#DCE8E8] bg-white p-7 shadow-[0_24px_48px_-28px_rgba(8,41,46,0.25)]">
      <Stamp className="absolute right-4 top-4" />
      <h3 className="pt-3 text-xl font-bold leading-7 text-[#0C2E30]">{title}</h3>
      <div aria-hidden="true" className="mt-4 flex flex-col gap-3">
        {children}
      </div>
      <p className="mt-auto pt-8 text-[13px] leading-5 text-[#51696B]">{footer}</p>
    </article>
  );
}

function KpiChip() {
  return (
    <span className="flex h-[42px] flex-1 items-center justify-center rounded-xl bg-[#E3F5F3] text-xs font-bold text-[#0A6B66]">
      [KPI]
    </span>
  );
}

/** Section 5 — Specimen pages (what the finished page could look like) */
export function SpecimenPages() {
  return (
    <Section bg="white">
      <SectionHead
        eyebrow="Specimen pages"
        lines={["What the finished page", "could look like"]}
        intro={[
          "Placeholder lines stand in for text. These are not customer",
          "examples and carry no real figures.",
        ]}
      />
      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[1fr_280px_1fr]">
        <Reveal className="h-full">
          <SpecimenCard title="Client report" footer="[Owner] · [Review date] · [Method version]">
            <Bar className="w-[45%]" />
            <div className="flex gap-2">
              <KpiChip />
              <KpiChip />
              <KpiChip />
            </div>
            <Bar className="w-full" />
            <Bar className="w-[94%]" />
            <Bar className="w-[88%]" />
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i} className="h-5 rounded-md border border-[#E4EDED] bg-[#F7FAFA]" />
              ))}
            </div>
            <Bar className="w-[70%]" />
            <Bar className="w-full" />
          </SpecimenCard>
        </Reveal>

        <Reveal delay={100} className="h-full">
          <div className="relative h-[320px] overflow-hidden rounded-[24px] lg:h-full">
            <Image
              src={`${IMG}/specimen-notes-on-desk.webp`}
              alt="Hands writing notes in a notebook beside a phone and laptop at night"
              fill
              sizes="(max-width: 1024px) 100vw, 280px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={200} className="h-full">
          <SpecimenCard title="Board brief" footer="[Issuer] · [Approval date] · [Distribution class]">
            <Bar className="w-[40%]" />
            <Bar className="w-full" />
            <Bar className="w-[90%]" />
            <div className="mt-1 rounded-2xl bg-[#E3F5F3] px-3 py-3">
              <p className="text-xs font-bold text-[#0C2E30]">Decision required</p>
              <Bar className="mt-3 w-[80%]" />
            </div>
            <div className="flex gap-2">
              <KpiChip />
              <KpiChip />
            </div>
            <Bar className="w-[75%]" />
          </SpecimenCard>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 6 — How to read an example (every example says what it is) */
export function ExampleLabels() {
  const labels = [
    {
      label: "Specimen",
      text: "Invented layout and placeholder text, made to show structure.",
      cls: "border-[#0A6B66] text-[#0A6B66]",
    },
    {
      label: "Illustrative",
      text: "A shape of data with values hidden on purpose.",
      cls: "border-dashed border-[#0A6B66] text-[#0A6B66]",
    },
    {
      label: "Proposed",
      text: "A design intent. Availability depends on the approved release.",
      cls: "border-[#C9952E] text-[#946A12]",
    },
  ];

  return (
    <Section bg="white">
      <SectionHead
        eyebrow="How to read an example"
        lines={["Every example says what", "it is"]}
        intro={[
          "Examples are illustrative. They carry no real account metrics,",
          "and the label is always visible.",
        ]}
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-[1fr_1fr_1fr_258px]">
        {labels.map((l, i) => (
          <Reveal key={l.label} delay={i * 80} className="h-full">
            <div className="flex h-full min-h-[200px] flex-col gap-4 rounded-[20px] border border-[#DCE8E8] bg-white p-7">
              <span
                className={`inline-flex self-start rounded-md border-[1.5px] px-3 py-1 text-xs font-bold uppercase tracking-[1.8px] ${l.cls}`}
              >
                {l.label}
              </span>
              <p className="max-w-[240px] text-[15px] leading-6 text-[#51696B]">{l.text}</p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={240} className="h-full">
          <div className="relative h-[200px] overflow-hidden rounded-[20px] lg:h-full">
            <Image
              src={`${IMG}/example-labels-laptop-work.webp`}
              alt="A man working on a laptop at a café table"
              fill
              sizes="(max-width: 640px) 100vw, 258px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 7 — KPI definition (a KPI is a definition before it is a number) */
export function KpiDefinition() {
  const rows = ["Unit", "Source family", "Numerator", "Denominator", "Period", "Owner", "Definition version"];

  return (
    <Section bg="dark">
      {/* 616 / 560 columns with a 64px gap at the 1440px design width */}
      <div className="grid items-center gap-12 lg:grid-cols-[616fr_560fr] lg:gap-16">
        <div className="flex min-w-0 flex-col">
          <Reveal>
            <div className="flex flex-col gap-4">
              <Eyebrow tone="dark">KPI definition</Eyebrow>
              <SplitText
                as="h2"
                lines={["A KPI is a definition before it", "is a number"]}
                className={H2_FIT_DARK}
              />
              <p className={`${INTRO} text-[#CFE7E4]`}>
                <Lines
                  text={[
                    "Every metric names its unit, source family, numerator,",
                    "denominator and period. A composite score with an invisible",
                    "method is not a KPI.",
                  ]}
                />
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative mt-9 h-[200px] w-full overflow-hidden rounded-[24px] sm:h-[240px]">
              <Image
                src={`${IMG}/kpi-definition-magnifier.webp`}
                alt="A magnifying glass resting beside a laptop on a pale desk"
                fill
                sizes="(max-width: 1024px) 100vw, 616px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="min-w-0">
          <div className="rounded-[28px] bg-white px-7 pb-7 pt-7">
            <div className="flex items-center justify-between gap-4">
              <p className="text-lg font-bold leading-7 text-[#0C2E30]">[Metric name]</p>
              <IllustrativePill />
            </div>
            <dl className="mt-1">
              {rows.map((r) => (
                <div
                  key={r}
                  className="grid h-[52px] grid-cols-[130px_1fr] items-center gap-3 border-b border-dashed border-[#DCE8E8] sm:grid-cols-[166px_1fr] sm:gap-0"
                >
                  <dt className="text-[15px] font-semibold text-[#0C2E30]">{r}</dt>
                  <dd>
                    <Bar />
                    <span className="sr-only">Not shown on this page</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px] leading-5 text-[#51696B]">
              Unknown or missing never becomes zero.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
