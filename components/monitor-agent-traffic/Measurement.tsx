import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT, H2_FIT_DARK } from "@/components/content-opportunities/ui";
import { Eyebrow } from "@/components/rank-tracking/ui";
import { CloudOffIcon } from "@/components/client-and-board-reports/icons";
import {
  Bar,
  IconTile,
  IllustrativePill,
  INTRO,
  Lines,
  Section,
  SectionHead,
  Tag,
} from "@/components/client-and-board-reports/ui";
import { IMG } from "./Hero";
import { ClockAlertIcon } from "./icons";

/** Section 7 — Period selection (dates, with the timezone in plain sight) */
export function PeriodSelection() {
  // 28 cells; cells 4–16 fall inside the selected period.
  const cells = Array.from({ length: 28 }, (_, i) => i >= 4 && i <= 16);

  return (
    <Section bg="white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-last lg:order-first">
          <div className="relative aspect-[588/507] w-full overflow-hidden rounded-[24px] shadow-[0_32px_64px_-28px_rgba(8,41,46,0.4)]">
            <Image
              src={`${IMG}/period-selection-analyst.webp`}
              alt="A woman holding a tablet while studying a sales dashboard on a desktop monitor"
              fill
              sizes="(max-width: 1024px) 100vw, 588px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-9">
          <Reveal>
            <div className="flex flex-col gap-4">
              <Eyebrow>Period selection</Eyebrow>
              <SplitText
                as="h2"
                lines={["Dates, with the timezone", "in plain sight"]}
                className={H2_FIT}
              />
              <p className={`${INTRO} text-[#51696B]`}>
                <Lines
                  text={[
                    "A concept of how periods would be chosen. Nothing here is",
                    "interactive, and no filter is implied.",
                  ]}
                />
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-[24px] border border-[#DCE8E8] bg-white p-6 shadow-[0_24px_48px_-28px_rgba(8,41,46,0.3)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-base font-bold text-[#0C2E30]">[Period start] – [Period end]</p>
                <span className="rounded-full border border-[#9EE8E0] bg-[#E3FAF7] px-3 py-0.5 text-xs font-semibold leading-5 text-[#3FCFC1]">
                  Timezone: [stated]
                </span>
              </div>
              <div aria-hidden="true" className="mt-5 grid grid-cols-7 gap-2">
                {cells.map((on, i) => (
                  <span
                    key={i}
                    className={`h-9 rounded-lg border ${
                      on ? "border-[#3FCFC1] bg-[#E3F5F3]" : "border-[#E4EDED] bg-[#F4F8F8]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function DefinitionCard({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="h-full rounded-[24px] border border-[#DCE8E8] bg-white p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="text-lg font-bold text-[#0C2E30]">{title}</p>
        <IllustrativePill />
      </div>
      <dl className="mt-3">
        {rows.map((r) => (
          <div
            key={r}
            className="grid h-[49px] grid-cols-[120px_1fr] items-center gap-3 border-b border-dashed border-[#DCE8E8] sm:grid-cols-[132px_1fr]"
          >
            <dt className="text-sm font-semibold text-[#0C2E30]">{r}</dt>
            <dd>
              <Bar />
              <span className="sr-only">Not shown on this page</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Section 8 — Metric definitions (every figure carries its own definition) */
export function MetricDefinitions() {
  return (
    <Section bg="tint">
      <SectionHead
        eyebrow="Metric definitions"
        lines={["Every figure carries its", "own definition"]}
        intro={[
          "Units, denominators, series dates and source version are",
          "stated in text, beside the number.",
        ]}
      />
      <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
        <Reveal className="h-full">
          <DefinitionCard
            title="[Metric: requests]"
            rows={["Unit", "Denominator", "Series dates", "Source version"]}
          />
        </Reveal>
        <Reveal delay={80} className="h-full">
          <DefinitionCard
            title="[Metric: verified share]"
            rows={["Numerator", "Denominator", "Method", "Source version"]}
          />
        </Reveal>
        <Reveal delay={160} className="h-full">
          <div className="h-full min-h-[200px] rounded-[24px] border border-dashed border-[#E6DCC4] bg-[#FAF6EA] p-7">
            <div className="flex items-center justify-between gap-3">
              <p className="text-lg font-bold text-[#0C2E30]">[Change vs prior period]</p>
              <span className="rounded-full border border-[#A6E3CF] bg-[#DDF3EA] px-2.5 py-0.5 text-xs font-semibold leading-5 text-[#4CC9A6]">
                Suppressed
              </span>
            </div>
            <p className="mt-4 text-[15px] leading-6 text-[#51696B]">
              Source population or filters differ between the periods, so the
              comparison is withheld, and the reason is shown.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 9 — Blind spots (four reasons a log never tells the whole story) */
export function BlindSpots() {
  const spots = [
    {
      title: "Sampling",
      text: "Not every request is retained. Sampling rate is stated.",
      image: `${IMG}/blind-spot-sampling.webp`,
      alt: "A colleague on the phone beside a monitor showing a business report at night",
    },
    {
      title: "Unmatched paths",
      text: "Requests outside the mapped paths are not in the analysis.",
      image: `${IMG}/blind-spot-unmatched-paths.webp`,
      alt: "A man at a desk looking at an annual report chart on a monitor",
    },
    {
      title: "CDN origin bypass",
      text: "Traffic that skips the observed layer is invisible to it.",
      image: `${IMG}/blind-spot-cdn-origin-bypass.webp`,
      alt: "Two women discussing a colourful analytics dashboard on a monitor",
    },
    {
      title: "Log loss",
      text: "Gaps and drops are shown as gaps, not as zero.",
      image: `${IMG}/blind-spot-log-loss.webp`,
      alt: "A team meeting at a table in front of a wall screen with charts",
    },
  ];

  return (
    <Section bg="dark">
      <SectionHead
        layout="center"
        dark
        eyebrow="Blind spots"
        lines={["Four reasons a log never tells the whole story"]}
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {spots.map((s, i) => (
          <Reveal key={s.title} delay={i * 80} className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#14363A]">
              <div className="relative h-[170px]">
                <Image src={s.image} alt={s.alt} fill sizes="(max-width: 640px) 100vw, 296px" className="object-cover" />
              </div>
              <div className="flex flex-col gap-1.5 p-6">
                <h3 className="text-lg font-bold leading-6 text-white">{s.title}</h3>
                <p className="text-[15px] leading-6 text-[#CFE7E4]">{s.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Section 10 — Status codes (an outcome is not proof of reading) */
export function StatusCodes() {
  const codes = [
    { code: "2xx", title: "Success", text: "The server answered. It does not show content was used.", color: "text-[#00C8B8]" },
    { code: "3xx", title: "Redirect", text: "May multiply requests. Never a measure of reach.", color: "text-[#8EA2F0]" },
    { code: "4xx", title: "Client error", text: "The request failed. Not a sign of intent.", color: "text-[#F0B44C]" },
    { code: "5xx", title: "Server error", text: "Retries may follow and inflate counts.", color: "text-[#E58A86]" },
  ];

  return (
    <Section bg="white">
      <SectionHead
        eyebrow="Status codes"
        lines={["An outcome is not proof of", "reading"]}
        intro={[
          "Status codes describe how a server answered. They do not",
          "show that anything was consumed.",
        ]}
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {codes.map((c, i) => (
          <Reveal key={c.code} delay={i * 80} className="h-full">
            <div className="flex h-full flex-col rounded-[20px] border border-[#DCE8E8] bg-white p-7">
              <p className={`text-[44px] font-bold leading-[52px] ${c.color}`}>{c.code}</p>
              <p className="mt-1 text-lg font-bold text-[#0C2E30]">{c.title}</p>
              <p className="mt-2 text-[15px] leading-6 text-[#51696B]">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Section 11 — Robots policy (a request for good manners, not a lock) */
export function RobotsPolicy() {
  return (
    <Section bg="tint">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>Robots policy</Eyebrow>
            <SplitText
              as="h2"
              lines={["A request for good", "manners, not a lock"]}
              className={H2_FIT}
            />
            <p className={`${INTRO} text-[#51696B]`}>
              <Lines
                text={[
                  "Robots directives may be respected by compliant crawlers.",
                  "They are not authentication, and a policy token is not",
                  "countable request traffic.",
                ]}
              />
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Tag>Policy metadata</Tag>
              <Tag>Not access control</Tag>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <figure className="rounded-[28px] bg-[#08292E] p-7">
            <div className="flex items-center justify-between gap-3">
              <figcaption className="text-base text-white">robots.txt</figcaption>
              <span className="rounded-full border border-[#2C7A73] bg-[#0F4A4A] px-3 py-0.5 text-xs font-semibold leading-5 text-[#8FE0D6]">
                Specimen
              </span>
            </div>
            <pre className="mt-5 overflow-x-auto font-sans text-base leading-7 text-white">
              <span className="text-[#5FE3D6]">User-agent:</span> [example-agent]
              {"\n"}
              <span className="text-[#5FE3D6]">Disallow:</span> [/example-path/]
              {"\n\n"}
              <span className="text-[#5FE3D6]">User-agent:</span> *{"\n"}
              <span className="text-[#5FE3D6]">Allow:</span> /
            </pre>
            <p className="mt-5 text-[13px] leading-5 text-[#CFE7E4]/80">
              Invented text. Not a recommendation for any site.
            </p>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 12 — Source provenance (a synthetic record, with the secrets removed) */
export function SourceProvenance() {
  const fields: { label: string; width?: string }[] = [
    { label: "Timestamp", width: "w-[46%]" },
    { label: "Path", width: "w-[65%]" },
    { label: "Status", width: "w-[19%]" },
    { label: "User-agent claim", width: "w-[74%]" },
    { label: "Verification method", width: "w-[56%]" },
    { label: "Source version", width: "w-[37%]" },
    { label: "IP address" },
    { label: "Tokens" },
  ];

  return (
    <Section bg="white">
      <SectionHead
        eyebrow="Source provenance"
        lines={["A synthetic record, with", "the secrets removed"]}
        intro={["The fields a trace would show, with IP addresses and tokens", "hidden."]}
      />
      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[636px_1fr]">
        <Reveal className="h-full">
          <dl className="h-full rounded-[24px] border border-[#DCE8E8] bg-white px-7 py-6">
            {fields.map((f) => (
              <div
                key={f.label}
                className="grid h-12 grid-cols-[150px_1fr] items-center gap-4 border-b border-dashed border-[#DCE8E8] sm:grid-cols-[176px_1fr]"
              >
                <dt className="text-[15px] font-semibold text-[#0C2E30]">{f.label}</dt>
                <dd>
                  {f.width ? (
                    <>
                      <Bar className={f.width} />
                      <span className="sr-only">Not shown on this page</span>
                    </>
                  ) : (
                    <span className="inline-flex rounded bg-[#2F4A4D] px-2.5 py-0.5 text-xs font-medium text-white/90">
                      Hidden
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={100} className="h-full">
          <div className="relative h-[320px] overflow-hidden rounded-[24px] lg:h-full">
            <Image
              src={`${IMG}/provenance-reviewing-dashboard.webp`}
              alt="Two colleagues reviewing a dashboard together on a desktop monitor"
              fill
              sizes="(max-width: 1024px) 100vw, 580px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 13 — Qualified example (specimen values, rights-cleared method) */
export function QualifiedExample() {
  // Synthetic stack heights (verified / claimed / unknown) for seven days.
  const days = [
    [72, 48, 60],
    [80, 52, 52],
    [66, 64, 72],
    [96, 42, 48],
    [86, 58, 66],
    [76, 68, 58],
    [90, 48, 62],
  ];
  const max = Math.max(...days.map((d) => d[0] + d[1] + d[2]));
  const hatch = {
    backgroundColor: "#F7D27E",
    backgroundImage: "repeating-linear-gradient(135deg, #F0B44C 0 3px, transparent 3px 7px)",
  };

  return (
    <Section bg="dark">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_616px] lg:gap-[50px]">
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow tone="dark">Qualified example</Eyebrow>
            <SplitText
              as="h2"
              lines={["Specimen values, rights-", "cleared method"]}
              className={H2_FIT_DARK}
            />
            <p className={`${INTRO} text-[#CFE7E4]`}>
              <Lines
                text={[
                  "Dates and values are not real customer evidence. A text table",
                  "is equal to the chart.",
                ]}
              />
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <figure className="rounded-[28px] bg-white p-7">
            <div
              className="flex h-[216px] items-end gap-2.5 sm:gap-4"
              role="img"
              aria-label="Illustrative stacked bar chart for seven days showing verified, claimed and unknown requests, with values hidden"
            >
              {days.map((d, i) => (
                <div key={i} className="flex h-full flex-1 flex-col justify-end gap-1">
                  <span className="rounded-[3px] bg-[#00C8B8]" style={{ height: `${(d[0] / max) * 100}%` }} />
                  <span className="rounded-[3px]" style={{ ...hatch, height: `${(d[1] / max) * 100}%` }} />
                  <span className="rounded-[3px] bg-[#9AA8A8]" style={{ height: `${(d[2] / max) * 100}%` }} />
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="mt-2 flex gap-2.5 sm:gap-4">
              {days.map((_, i) => (
                <span key={i} className="flex-1 text-center text-xs text-[#51696B]">
                  [Day]
                </span>
              ))}
            </div>
            <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#0C2E30]">
              <span className="inline-flex items-center gap-2">
                <span className="size-3.5 rounded-[3px] bg-[#00C8B8]" /> Verified
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-3.5 rounded-[3px]" style={hatch} /> Claimed
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-3.5 rounded-[3px] bg-[#9AA8A8]" /> Unknown
              </span>
            </figcaption>
            <span className="mt-5 inline-flex rounded-full border border-[#9EE8E0] bg-[#E3FAF7] px-3 py-1 text-xs font-semibold leading-5 text-[#3FCFC1]">
              Illustrative · values hidden
            </span>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 14 — When evidence is missing (say it is missing, do not draw a zero) */
export function MissingEvidence() {
  const cards = [
    {
      Icon: CloudOffIcon,
      title: "No coverage",
      text: "Rights missing, or the source was not collected. No empty metric and no spurious zero appears.",
      state: "Not collected",
    },
    {
      Icon: ClockAlertIcon,
      title: "Stale data",
      text: "Data is late or verification has expired. Comparisons freeze and freshness is shown.",
      state: "Frozen · [last reviewed]",
    },
  ];

  return (
    <Section bg="white">
      <SectionHead
        layout="center"
        eyebrow="When evidence is missing"
        lines={["Say it is missing. Do not draw a zero."]}
      />
      <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1fr_1fr_362px]">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 80} className="h-full">
            <div className="flex h-full min-h-[340px] flex-col rounded-[24px] border border-[#DCE8E8] bg-white p-7">
              <IconTile Icon={c.Icon} />
              <h3 className="mt-4 text-lg font-bold text-[#0C2E30]">{c.title}</h3>
              <p className="mt-2 max-w-[340px] text-[15px] leading-6 text-[#51696B]">{c.text}</p>
              <p className="mt-auto flex h-[62px] items-center justify-center rounded-xl border-2 border-dashed border-[#DCE8E8] bg-[#F4F8F8] text-base font-medium text-[#3E5A5D]">
                {c.state}
              </p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={160} className="h-full">
          <div className="relative h-[340px] overflow-hidden rounded-[24px] lg:h-full">
            <Image
              src={`${IMG}/missing-evidence-notes.webp`}
              alt="Hands writing in a notebook beside a phone and laptop in low light"
              fill
              sizes="(max-width: 1024px) 100vw, 362px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
