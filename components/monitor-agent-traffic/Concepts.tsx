import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { Eyebrow } from "@/components/rank-tracking/ui";
import {
  BadgeCheckIcon,
  CheckCircleIcon,
  HelpCircleIcon,
  QuoteIcon,
} from "@/components/client-and-board-reports/icons";
import {
  IconTile,
  ImageBanner,
  INTRO,
  Lines,
  Section,
  SectionHead,
} from "@/components/client-and-board-reports/ui";
import { IMG } from "./Hero";
import {
  BotIcon,
  FileTextIcon,
  PointerClickIcon,
  ReferralIcon,
  ServerIcon,
  UserSearchIcon,
  XCircleIcon,
} from "./icons";

/** Section 2 — Before any chart (a request is not a visit) */
export function RequestNotVisit() {
  const kinds = [
    { Icon: ServerIcon, label: "Request" },
    { Icon: PointerClickIcon, label: "Visit" },
    { Icon: QuoteIcon, label: "AI citation" },
    { Icon: ReferralIcon, label: "Referral" },
  ];

  return (
    <Section bg="white" id="request-not-visit">
      <SectionHead
        layout="center"
        eyebrow="Before any chart"
        lines={["A request is not a visit"]}
        intro={[
          "Four things that look alike are four different kinds of evidence. Each has its own",
          "source and its own limits.",
        ]}
      />
      <div className="mt-12 grid grid-cols-2 gap-4 lg:mt-16 lg:flex lg:items-center lg:gap-0">
        {kinds.map((k, i) => (
          <div key={k.label} className="contents">
            {i > 0 && (
              <span
                aria-hidden="true"
                className="hidden w-14 shrink-0 text-center text-[28px] font-bold text-[#0A6B66] lg:block"
              >
                ≠
              </span>
            )}
            <Reveal delay={i * 80} className="lg:flex-1">
              <div className="flex flex-col items-center gap-4 rounded-[20px] border border-[#DCE8E8] bg-white px-6 py-7 shadow-[0_16px_40px_-28px_rgba(8,41,46,0.3)]">
                <IconTile Icon={k.Icon} />
                <p className="text-lg font-bold text-[#0C2E30]">{k.label}</p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
      <Reveal delay={80}>
        <div className="mt-3">
          <ImageBanner
            src={`${IMG}/request-not-visit-dashboards.webp`}
            alt="An analyst looking at two monitors full of traffic dashboards"
            className="h-[240px] sm:h-[320px] lg:h-[410px]"
          />
        </div>
      </Reveal>
    </Section>
  );
}

/** Section 3 — Questions this page answers (the questions teams actually ask) */
export function TeamQuestions() {
  const qa = [
    {
      q: "Are automated systems visiting important content?",
      a: "We explain which eligible request evidence exists, its limits, and how to read it. No ranking promises.",
    },
    {
      q: "What changed in access patterns?",
      a: "Comparable periods and evidence-led change labels, never a cause stated as fact.",
    },
    {
      q: "Can a request be attributed to a named crawler?",
      a: "Verified, claimed and unknown are kept apart, each with its method.",
    },
    {
      q: "Can we show client logs or IPs publicly?",
      a: "No. Public pages use rights-cleared synthetic specimens and strict tenant separation.",
    },
    {
      q: "How do I brief a client responsibly?",
      a: "Methods, caveats, freshness and a human review step travel with every claim.",
    },
    {
      q: "Does ZoiQuest monitor every AI agent?",
      a: "No total coverage is implied. Only eligible patterns from approved sources.",
    },
  ];

  return (
    <Section bg="tint">
      <SectionHead
        eyebrow="Questions this page answers"
        lines={["The questions teams", "actually ask"]}
        intro="Each answer states the limit as plainly as the capability."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-10">
        {qa.map((item, i) => (
          <Reveal key={item.q} delay={(i % 3) * 80} className="h-full">
            <div className="flex h-full flex-col">
              <p className="relative z-10 rounded-[20px] bg-[#0F5257] px-[22px] py-[18px] text-[17px] font-semibold leading-6 text-white">
                {item.q}
              </p>
              <p className="-mt-2 ml-6 flex-1 rounded-b-[20px] rounded-tl-[20px] border border-[#DCE8E8] bg-white px-[22px] pb-5 pt-7 text-[15px] leading-6 text-[#51696B]">
                {item.a}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const GLOSSARY = [
  {
    term: "Request",
    is: "One eligible observed HTTP request in a disclosed source and time frame.",
    not: "A unique human visit or a person.",
  },
  {
    term: "Verified crawler",
    is: "A request attributed by a recorded verification method and a current mapping.",
    not: "All traffic from the vendor.",
  },
  {
    term: "Claimed crawler",
    is: "A user-agent or marker that claims an operator without enough corroboration.",
    not: "Identity verified, or malicious by default.",
  },
  {
    term: "User-triggered agent",
    is: "Automated fetching tied to a user-initiated task, when provider evidence supports it.",
    not: "A confirmed person’s intention or a future referral.",
  },
  {
    term: "Unknown automation",
    is: "Signals suggest automation, but identity and purpose are unresolved.",
    not: "Proof of a specific AI provider.",
  },
  {
    term: "Eligible coverage",
    is: "Rights-cleared paths, windows, interfaces and connectors that were included.",
    not: "The whole web property, or all CDN and origin traffic.",
  },
  {
    term: "Robots control",
    is: "A directive that compliant crawlers may respect. It is policy metadata.",
    not: "A visit, or access authorization.",
  },
  {
    term: "AI citation or referral",
    is: "A separate evidence family from the applicable answer or referrer source.",
    not: "Something inferred from server log request counts.",
  },
];

/** Section 4 — Measurement glossary (what each term means, and what it never does) */
export function Glossary() {
  return (
    <Section bg="white" id="glossary">
      <div className="grid items-start gap-12 lg:grid-cols-[420px_1fr] lg:gap-16">
        <div className="flex flex-col gap-9 lg:sticky lg:top-28">
          <Reveal>
            <div className="flex flex-col gap-4">
              <Eyebrow>Measurement glossary</Eyebrow>
              <SplitText
                as="h2"
                lines={["What each term", "means, and what it", "never does"]}
                className={H2_FIT}
              />
              <p className={`${INTRO} text-[#51696B]`}>
                <Lines
                  text={[
                    "Eight terms, each with a tick for what it",
                    "means and a cross for the claim it must not",
                    "be stretched into.",
                  ]}
                />
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[420/300] w-full overflow-hidden rounded-[24px] shadow-[0_32px_64px_-28px_rgba(8,41,46,0.4)]">
              <Image
                src={`${IMG}/glossary-code-on-laptop.webp`}
                alt="A laptop showing code on a desk beside a monitor and a lamp"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <dl className="overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white">
            {GLOSSARY.map((g, i) => (
              <div
                key={g.term}
                className={`grid gap-3 px-6 py-5 sm:grid-cols-[170px_1fr_1fr] sm:gap-5 ${
                  i > 0 ? "border-t border-[#DCE8E8]" : ""
                }`}
              >
                <dt className="text-base font-bold leading-6 text-[#0C2E30]">{g.term}</dt>
                <dd className="flex gap-2.5 text-sm leading-[21px] text-[#3E5A5D]">
                  <CheckCircleIcon className="mt-px size-[18px] shrink-0 text-[#1E9C8C]" />
                  <span>
                    <span className="sr-only">Means: </span>
                    {g.is}
                  </span>
                </dd>
                <dd className="flex gap-2.5 text-sm leading-[21px] text-[#51696B]">
                  <XCircleIcon className="mt-px size-[18px] shrink-0 text-[#D9706B]" />
                  <span>
                    <span className="sr-only">Never: </span>
                    {g.not}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 5 — Crawler identity (from a claim to a verified name) */
export function CrawlerIdentity() {
  const levels = [
    {
      Icon: HelpCircleIcon,
      title: "Unknown automation",
      text: "Signals suggest automation. Never named as a provider, with confidence bounds explained.",
      border: "border-[#4E6B6E]",
    },
    {
      Icon: UserSearchIcon,
      title: "Claimed crawler",
      text: "A user-agent says so. Not corroborated, and not assumed hostile.",
      border: "border-[#F0B44C]",
    },
    {
      Icon: BotIcon,
      title: "User-triggered agent",
      text: "Fetching linked to a user task, only where provider evidence supports it.",
      border: "border-[#8EA2F0]",
    },
    {
      Icon: BadgeCheckIcon,
      title: "Verified crawler",
      text: "Network or provider verification, with a current mapping and a method.",
      border: "border-[#00C8B8]",
    },
  ];

  return (
    <Section bg="dark">
      <SectionHead
        layout="center"
        dark
        eyebrow="Crawler identity"
        lines={["From a claim to a verified name"]}
        intro="Identity is earned by evidence. Anything short of it keeps a more modest label."
      />
      <Reveal delay={80}>
        <div className="mx-auto mt-12 max-w-[1140px] lg:mt-16" aria-hidden="true">
          <div
            className="h-3 rounded-full"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #4E6B6E 0%, #F0B44C 38%, #8FD48A 68%, #00C8B8 100%)",
            }}
          />
          <div className="mt-3 grid grid-cols-4 text-[13px] font-semibold text-[#CFE7E4]">
            <span>Unknown</span>
            <span className="text-center">Claimed</span>
            <span className="text-center">User-triggered</span>
            <span className="text-right">Verified</span>
          </div>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {levels.map((l, i) => (
          <Reveal key={l.title} delay={i * 80} className="h-full">
            <div
              className={`flex h-full flex-col gap-3 rounded-[20px] border border-t-[3px] bg-[#14363A] p-7 ${l.border}`}
            >
              <IconTile Icon={l.Icon} />
              <h3 className="pt-1 text-lg font-bold leading-6 text-white">{l.title}</h3>
              <p className="text-[15px] leading-6 text-[#CFE7E4]">{l.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Section 6 — Request versus visit (one page, many requests) */
export function OnePageManyRequests() {
  const fanOut = ["Request", "Redirect (3xx)", "Retry", "Asset fetch"];

  return (
    <Section bg="white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>Request versus visit</Eyebrow>
            <SplitText as="h2" lines={["One page, many requests"]} className={H2_FIT} />
            <p className={`${INTRO} text-[#51696B]`}>
              <Lines
                text={[
                  "Redirects and retries can multiply requests. Request counts",
                  "never describe unique reach.",
                ]}
              />
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <figure
            className="grid grid-cols-[110px_40px_1fr] items-center sm:grid-cols-[150px_80px_1fr]"
            aria-label="One page can produce a request, a redirect, a retry and asset fetches"
          >
            <div className="flex flex-col items-center gap-3 rounded-[20px] border border-[#DCE8E8] bg-white px-4 py-6">
              <span className="flex size-12 items-center justify-center rounded-xl bg-[#E3F5F3] text-[#0C3B3E]">
                <FileTextIcon className="size-[22px]" />
              </span>
              <span className="text-base font-bold text-[#0C2E30]">One page</span>
            </div>
            <div aria-hidden="true" className="flex h-[100px] flex-col justify-between py-1">
              {fanOut.map((f) => (
                <span key={f} className="block h-0.5 bg-[#00C8B8]" />
              ))}
            </div>
            <ul className="flex flex-col gap-3">
              {fanOut.map((f) => (
                <li
                  key={f}
                  className="rounded-xl bg-[#E3F5F3] px-4 py-2.5 text-[15px] font-semibold text-[#0C3B3E]"
                >
                  {f}
                </li>
              ))}
            </ul>
          </figure>
        </Reveal>
      </div>
      <Reveal delay={80}>
        <div className="mt-16">
          <ImageBanner
            src={`${IMG}/one-page-many-requests.webp`}
            alt="A hand pointing at a spreadsheet on one of two monitors"
            className="h-[220px] sm:h-[300px] lg:h-[361px]"
          />
        </div>
      </Reveal>
    </Section>
  );
}
