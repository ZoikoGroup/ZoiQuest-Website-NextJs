import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { Eyebrow } from "@/components/rank-tracking/ui";
import {
  BadgeCheckIcon,
  CheckCircleIcon,
  CrosshairIcon,
  DatabaseIcon,
  LockIcon,
  QuoteIcon,
  RulerIcon,
  ScaleIcon,
  SendIcon,
  ShieldIcon,
  UserCheckIcon,
  XIcon,
} from "./icons";
import {
  Bar,
  IconTile,
  ImageBanner,
  IMG,
  INTRO,
  Lines,
  Section,
  SectionHead,
  Stamp,
  Tag,
} from "./ui";

/** Section 13 — Report lifecycle (four gates before anything is delivered) */
export function Lifecycle() {
  const gates = [
    { Icon: DatabaseIcon, title: "Source eligibility", text: "Only licensed, in-scope sources feed the draft." },
    { Icon: CrosshairIcon, title: "Report scope", text: "Entity, brand, workspace, market and period are fixed." },
    { Icon: UserCheckIcon, title: "Reviewer approval", text: "A human owner signs off. No self-approval." },
    { Icon: SendIcon, title: "Controlled distribution", text: "Named recipients, a channel, an expiry and revocation." },
  ];
  const stages = ["Draft", "Review", "Approve", "Distribute"];

  return (
    <Section bg="white">
      <SectionHead
        layout="center"
        eyebrow="Report lifecycle"
        lines={["Four gates before anything is delivered"]}
        intro={[
          "Source eligibility, report scope, reviewer approval and controlled distribution.",
          "Nothing is published automatically.",
        ]}
      />
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
        {gates.map((g, i) => (
          <li key={g.title} className="h-full">
            <Reveal delay={i * 80} className="h-full">
              <div className="relative flex h-full flex-col gap-3 rounded-[20px] border border-[#DCE8E8] bg-white p-7 shadow-[0_16px_40px_-28px_rgba(8,41,46,0.3)]">
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-5 text-[34px] font-bold leading-none text-[#D6F1EE]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <IconTile Icon={g.Icon} />
                <h3 className="pt-1 text-lg font-bold leading-6 text-[#0C2E30]">{g.title}</h3>
                <p className="text-[15px] leading-6 text-[#51696B]">{g.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <Reveal delay={80}>
        <div className="mt-5">
          <ImageBanner
            src={`${IMG}/lifecycle-team-review.webp`}
            alt="Four colleagues leaning over a table, reviewing work together"
            caption="Every gate has a named human owner"
            className="h-[260px] sm:h-[340px] lg:h-[413px]"
          />
        </div>
      </Reveal>
      <div className="-mt-1 flex flex-wrap items-center justify-center gap-3 pt-3 sm:gap-10">
        {stages.map((s) => (
          <span
            key={s}
            className="rounded-full border border-[#BFE9E4] bg-[#E3F5F3] px-5 py-2 text-base font-semibold text-[#0C2E30]"
          >
            {s}
          </span>
        ))}
        <span className="rounded-full border border-[#F1DDB4] bg-[#FBEFD5] px-5 py-2 text-base font-semibold text-[#0C2E30]">
          Correct / revoke
        </span>
      </div>
    </Section>
  );
}

/** Section 14 — Review and sign-off (the author never approves their own report) */
export function SignOff() {
  return (
    <Section bg="tint">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>Review and sign-off</Eyebrow>
            <SplitText
              as="h2"
              lines={["The author never", "approves their own report"]}
              className={H2_FIT}
            />
            <p className={`${INTRO} text-[#51696B]`}>
              <Lines
                text={[
                  "Human owner gates and separation of duties. Approval of the",
                  "content is not permission to send it.",
                ]}
              />
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Tag>Author</Tag>
              <Tag>Reviewer</Tag>
              <Tag>Issuer</Tag>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="relative aspect-[588/340] w-full overflow-hidden rounded-[24px] shadow-[0_32px_64px_-28px_rgba(8,41,46,0.4)] lg:rounded-[32px]">
            <Image
              src={`${IMG}/signoff-reviewing-charts.webp`}
              alt="Colleagues at a wooden table reviewing printed bar and pie charts"
              fill
              sizes="(max-width: 1024px) 100vw, 588px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 15 — Evidence chain (trace any claim back to where it came from) */
export function EvidenceChain() {
  const steps = [
    { Icon: QuoteIcon, label: "Claim" },
    { Icon: RulerIcon, label: "Method" },
    { Icon: DatabaseIcon, label: "Source" },
    { Icon: ScaleIcon, label: "Rights" },
    { Icon: BadgeCheckIcon, label: "Approver" },
  ];

  return (
    <Section bg="dark">
      <SectionHead
        layout="center"
        dark
        eyebrow="Evidence chain"
        lines={["Trace any claim back to where it came from"]}
      />
      <Reveal delay={100}>
        <ol className="mx-auto mt-12 grid max-w-[1080px] grid-cols-5 lg:mt-16">
          {steps.map((s, i) => (
            <li key={s.label} className="relative flex flex-col items-center gap-3">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-[calc(50%+32px)] top-6 w-[calc(100%-64px)] border-t-2 border-dashed border-[#00C8B8]/70"
                />
              )}
              <IconTile Icon={s.Icon} className="size-12 rounded-xl bg-[#E3F5F3]" />
              <span className="text-sm font-semibold text-white sm:text-base">{s.label}</span>
            </li>
          ))}
        </ol>
      </Reveal>
      <p className="mt-14 text-center text-[13px] leading-5 text-[#CFE7E4]/80">
        No private tokens, URLs or licensed excerpts appear anywhere on this public page.
      </p>
    </Section>
  );
}

type Access = "yes" | "locked" | "no";

/** Section 16 — Permissions (sharing is scoped, never implied) */
export function Permissions() {
  const cols = ["Client lead", "Board member", "Other client"];
  const rows: { scope: string; access: Access[] }[] = [
    { scope: "This report", access: ["yes", "yes", "no"] },
    { scope: "Technical appendix", access: ["yes", "locked", "no"] },
    { scope: "Other workspaces", access: ["no", "no", "no"] },
    { scope: "Private rows", access: ["no", "no", "no"] },
  ];
  const cell = {
    yes: { Icon: CheckCircleIcon, label: "Allowed" },
    locked: { Icon: LockIcon, label: "Restricted" },
    no: { Icon: XIcon, label: "Not allowed" },
  };

  return (
    <Section bg="white">
      <SectionHead
        eyebrow="Permissions"
        lines={["Sharing is scoped, never", "implied"]}
        intro={[
          "No recipient can reach wider data than the original tenant and",
          "workspace permissions allow.",
        ]}
      />
      <Reveal delay={80}>
        <div className="mt-12 lg:mt-16">
          <ImageBanner
            src={`${IMG}/permissions-scoped-sharing.webp`}
            alt="Two people pointing at a printed spreadsheet in front of pie charts"
            caption="Scope each recipient, one by one"
          />
        </div>
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-16 overflow-x-auto rounded-[20px] border border-[#DCE8E8]">
          <table className="w-full min-w-[620px] border-collapse text-left">
            <caption className="sr-only">Specimen permission matrix</caption>
            <thead className="bg-[#F4F8F8]">
              <tr>
                <th scope="col" className="px-6 py-5 text-[15px] font-bold text-[#0C2E30]">
                  Scope
                </th>
                {cols.map((c) => (
                  <th key={c} scope="col" className="px-6 py-5 text-[15px] font-bold text-[#0C2E30]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.scope} className="border-t border-[#DCE8E8]">
                  <th scope="row" className="px-6 py-5 text-[15px] font-semibold text-[#0C2E30]">
                    {r.scope}
                  </th>
                  {r.access.map((a, i) => {
                    const { Icon, label } = cell[a];
                    return (
                      <td key={cols[i]} className="px-6 py-5 text-[#0A6B66]">
                        <Icon className="size-[22px]" />
                        <span className="sr-only">{label}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <p className="mt-16 text-[13px] leading-5 text-[#51696B]">
        Specimen matrix to explain the idea. It is not a live permission list.
      </p>
    </Section>
  );
}

/** Section 17 — Controlled distribution (delivery is a recipient, a channel and an expiry) */
export function Distribution() {
  const fields = ["Recipient", "Channel", "Expires", "Revocation"];

  return (
    <Section bg="white">
      <SectionHead
        eyebrow="Controlled distribution"
        lines={["Delivery is a recipient, a", "channel and an expiry"]}
        intro={[
          "A specimen of the idea only, until a delivery service is verified.",
          "Nothing is forwarded automatically.",
        ]}
      />
      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-[640px_1fr]">
        <Reveal className="h-full">
          <div className="relative h-full min-h-[300px] rounded-[24px] border border-[#DCE8E8] bg-white px-8 pb-10 pt-9">
            <Stamp className="absolute right-5 top-4" />
            <dl className="mt-4">
              {fields.map((f) => (
                <div
                  key={f}
                  className="grid grid-cols-[110px_1fr] items-center gap-6 border-b border-dashed border-[#DCE8E8] py-5 sm:grid-cols-[136px_1fr]"
                >
                  <dt className="text-xs font-bold uppercase tracking-[1.4px] text-[#0A6B66]">{f}</dt>
                  <dd>
                    <Bar />
                    <span className="sr-only">Not shown on this page</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        <Reveal delay={100} className="h-full">
          <div className="relative h-[300px] overflow-hidden rounded-[24px] lg:h-full">
            <Image
              src={`${IMG}/distribution-reviewing-folder.webp`}
              alt="A woman leaning by an office window, reading a document in a folder"
              fill
              sizes="(max-width: 1024px) 100vw, 576px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 18 — Trust boundary (the public page and the protected workspace stay apart) */
export function TrustBoundary() {
  return (
    <Section bg="tint">
      <SectionHead
        layout="center"
        eyebrow="Trust boundary"
        lines={["The public page and the protected workspace stay", "apart"]}
      />
      <Reveal delay={80}>
        <div className="mt-12 lg:mt-16">
          <ImageBanner
            src={`${IMG}/trust-boundary-tablet.webp`}
            alt="A woman in a blazer holding a tablet at a desk"
            className="h-[220px] sm:h-[300px] lg:h-[368px]"
          />
        </div>
      </Reveal>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_120px_1fr] lg:gap-0">
        <Reveal className="h-full">
          <div className="h-full rounded-[24px] border border-[#DCE8E8] bg-white p-9">
            <h3 className="text-xl font-bold leading-7 text-[#0C2E30]">Public page</h3>
            <p className="mt-3 text-[15px] leading-6 text-[#51696B]">
              Explanations, diagrams and specimens only.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>Static content</Tag>
              <Tag>No sign-in data</Tag>
            </div>
          </div>
        </Reveal>
        <div className="relative flex items-center justify-center py-2 lg:py-0">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-[14px] hidden border-l-2 border-dashed border-[#00C8B8] lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-[14px] hidden border-l-2 border-dashed border-[#00C8B8] lg:block"
          />
          <div className="flex flex-col items-center gap-1 text-[#0A6B66]">
            <ShieldIcon className="size-[22px]" />
            <span className="text-[13px] font-semibold">Boundary</span>
          </div>
        </div>
        <Reveal delay={100} className="h-full">
          <div className="h-full rounded-[24px] bg-[#14363A] p-9">
            <h3 className="text-xl font-bold leading-7 text-white">Protected workspace</h3>
            <p className="mt-3 text-[15px] leading-6 text-[#CFE7E4]">
              Tenant data, reviews, approvals and distribution.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Tag>Sign-in</Tag>
              <Tag>Per-tenant</Tag>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 19 — Corrections (corrected means visible, never quietly replaced) */
export function Corrections() {
  const versions = [
    {
      title: "Version 3 · Current",
      text: "Reason for correction shown.",
      status: "Issued",
      cls: "bg-[#E3F5F3] text-[#0A6B66]",
      offset: "lg:ml-0",
      faded: false,
    },
    {
      title: "Version 2",
      text: "Superseded. Recipients notified.",
      status: "Superseded",
      cls: "bg-[#FBEFD5] text-[#946A12]",
      offset: "lg:ml-6",
      faded: false,
    },
    {
      title: "Version 1",
      text: "Withdrawn with a visible reason.",
      status: "Withdrawn",
      cls: "bg-[#E8F6F4] text-[#3E9C93]",
      offset: "lg:ml-12",
      faded: true,
    },
  ];

  return (
    <Section bg="white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8">
          <Reveal>
            <div className="flex flex-col gap-4">
              <Eyebrow>Corrections</Eyebrow>
              <SplitText
                as="h2"
                lines={["Corrected means visible,", "never quietly replaced"]}
                className={H2_FIT}
              />
              <p className={`${INTRO} text-[#51696B]`}>
                <Lines
                  text={[
                    "A revision or withdrawal shows its reason, version and",
                    "affected audience.",
                  ]}
                />
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[588/220] w-full overflow-hidden rounded-[24px] shadow-[0_32px_64px_-28px_rgba(8,41,46,0.4)]">
              <Image
                src={`${IMG}/corrections-reviewing-clipboard.webp`}
                alt="A woman reviewing a clipboard in front of a board of printed charts"
                fill
                sizes="(max-width: 1024px) 100vw, 588px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <ol className="flex flex-col">
          {versions.map((v, i) => (
            <li key={v.title} className={`relative ${v.offset} ${i > 0 ? "-mt-1" : ""}`} style={{ zIndex: 3 - i }}>
              <Reveal delay={i * 100}>
                <div
                  className={`flex items-center justify-between gap-4 rounded-[20px] border border-[#DCE8E8] bg-white px-6 py-6 ${
                    i === 0 ? "shadow-[0_16px_40px_-20px_rgba(8,41,46,0.3)]" : ""
                  }`}
                >
                  <div className={v.faded ? "opacity-80" : ""}>
                    <p className="text-base font-bold text-[#0C2E30]">{v.title}</p>
                    <p className="mt-1 text-[15px] text-[#51696B]">{v.text}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[1.2px] ${v.cls}`}
                  >
                    {v.status}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
