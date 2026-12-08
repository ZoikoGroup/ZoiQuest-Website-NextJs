import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ArrowRightIcon } from "@/components/rank-tracking/icons";
import { Eyebrow } from "@/components/rank-tracking/ui";
import { BadgeCheckIcon, ScaleIcon } from "@/components/client-and-board-reports/icons";
import {
  IconTile,
  ImageBanner,
  INTRO,
  Lines,
  Section,
  SectionHead,
} from "@/components/client-and-board-reports/ui";
import { IMG } from "./Hero";
import { KeyIcon, ScissorsIcon, SquareXIcon, UserSearchIcon } from "./icons";

/** Section 15 — Policy and privacy boundary (private logs stay in custody) */
export function PrivacyBoundary() {
  const items = [
    { Icon: SquareXIcon, title: "Private log custody", text: "Raw requests stay inside the owning tenant." },
    { Icon: KeyIcon, title: "Access control", text: "Only authorised roles can reach the data." },
    { Icon: ScissorsIcon, title: "Data minimisation", text: "Only the fields a measurement needs are kept." },
  ];

  return (
    <Section bg="tint">
      <SectionHead
        eyebrow="Policy and privacy boundary"
        lines={["Private logs stay in", "custody"]}
        intro={["Public pages teach the method. Tenant logs are never shown", "here."]}
      />
      <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 80} className="h-full">
            <div className="flex h-full flex-col gap-3 rounded-[24px] border border-[#DCE8E8] bg-white p-7">
              <IconTile Icon={it.Icon} />
              <h3 className="pt-2 text-lg font-bold text-[#0C2E30]">{it.title}</h3>
              <p className="text-[15px] leading-6 text-[#51696B]">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Section 16 — Review and approval (every public claim has two signatures) */
export function ReviewApproval() {
  return (
    <Section bg="white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>Review and approval</Eyebrow>
            <SplitText
              as="h2"
              lines={["Every public claim has two", "signatures"]}
              className={H2_FIT}
            />
            <p className={`${INTRO} text-[#51696B]`}>
              <Lines
                text={[
                  "An analyst and a legal or data owner approve each public",
                  "traffic claim and sample before it appears.",
                ]}
              />
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div
            role="group"
            className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3"
            aria-label="Analyst plus legal or data owner equals an approved claim"
          >
            <div className="flex h-full flex-col items-center gap-2 rounded-[20px] border border-[#DCE8E8] bg-white px-3 py-6 text-center shadow-[0_16px_40px_-28px_rgba(8,41,46,0.3)]">
              <IconTile Icon={UserSearchIcon} />
              <p className="mt-1 text-base font-bold text-[#0C2E30]">Analyst</p>
              <p className="text-[13px] leading-[18px] text-[#51696B]">Checks method and sample</p>
            </div>
            <span aria-hidden="true" className="text-2xl font-bold text-[#0A6B66]">
              +
            </span>
            <div className="flex h-full flex-col items-center gap-2 rounded-[20px] border border-[#DCE8E8] bg-white px-3 py-6 text-center shadow-[0_16px_40px_-28px_rgba(8,41,46,0.3)]">
              <IconTile Icon={ScaleIcon} />
              <p className="mt-1 text-base font-bold leading-5 text-[#0C2E30]">Legal / data owner</p>
              <p className="text-[13px] leading-[18px] text-[#51696B]">Checks rights and privacy</p>
            </div>
            <span aria-hidden="true" className="text-2xl font-bold text-[#0A6B66]">
              =
            </span>
            <div className="flex h-full flex-col items-center justify-center gap-2 rounded-[20px] border-2 border-[#9EE8E0] bg-[#E3F5F3] px-3 py-6 text-center">
              <BadgeCheckIcon className="size-[22px] text-[#0C3B3E]" />
              <p className="mt-1 text-base font-bold text-[#0C2E30]">Approved claim</p>
              <p className="text-[13px] leading-[18px] text-[#51696B]">Dated and versioned</p>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={80}>
        <div className="mt-16">
          <ImageBanner
            src={`${IMG}/review-approval-analyst.webp`}
            alt="An analyst comparing a bar chart on a tablet with a dashboard on a desktop monitor"
            className="h-[240px] sm:h-[340px] lg:h-[457px]"
          />
        </div>
      </Reveal>
    </Section>
  );
}

/** Section 17 — Related use cases (keep exploring Measure & Report) */
export function RelatedUseCases() {
  const items = [
    {
      title: "Compare countries",
      text: "Markets side by side, without mixing language and country.",
      href: "/compare-countries",
      image: `${IMG}/related-compare-countries.webp`,
    },
    {
      title: "Explain visibility changes",
      text: "Trace an observed shift to its source and possible explanations.",
      href: "/explain-visibility-changes",
      image: `${IMG}/related-explain-visibility.webp`,
    },
    {
      title: "Client & board reports",
      text: "Reports reviewed before they are read.",
      href: "/client-and-board-reports",
      image: `${IMG}/related-client-board-reports.webp`,
    },
  ];

  return (
    <Section bg="tint">
      <SectionHead eyebrow="Related use cases" lines={["Keep exploring Measure & Report"]} />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 80} className="h-full">
            <Link
              href={it.href}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(8,41,46,0.35)]"
            >
              <div className="relative h-[200px]">
                <Image src={it.image} alt="" fill sizes="(max-width: 640px) 100vw, 400px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-7">
                <h3 className="text-xl font-bold leading-7 text-[#0C2E30]">{it.title}</h3>
                <p className="text-[15px] leading-6 text-[#51696B]">{it.text}</p>
                <span className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-[#0C3B3E] group-hover:text-[#0A6B66]">
                  Open
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Section 19 — See it in context (closing CTA) */
export function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="relative mx-auto flex min-h-[540px] max-w-[1416px] items-end overflow-hidden rounded-[40px] bg-[#DDE7E6] sm:items-center lg:rounded-[64px]">
        <Image
          src={`${IMG}/cta-see-it-in-context.webp`}
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1416px"
          className="object-cover object-[70%_center]"
        />

        <Reveal className="relative z-10 w-full p-4 sm:p-12">
          <div className="flex max-w-[620px] flex-col items-start gap-4 rounded-[28px] bg-white p-7 shadow-[0_24px_60px_-24px_rgba(8,41,46,0.35)] sm:p-11 lg:rounded-[40px]">
            <Eyebrow>See it in context</Eyebrow>
            <SplitText
              as="h2"
              lines={["See which automated", "requests can be", "qualified."]}
              className="text-3xl font-bold leading-[1.12] tracking-[-0.02em] text-[#0C2E30] sm:text-[44px] sm:leading-[50px]"
            />
            <p className="text-[15px] leading-6 text-[#51696B]">
              <Lines
                text={[
                  "Book a demo to walk through how eligible crawler and agent request",
                  "patterns could be investigated. Real coverage depends on approved",
                  "sources and permissions.",
                ]}
              />
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#book-demo"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0F5A5E] px-7 py-3.5 text-base font-semibold leading-[25.6px] text-white transition-colors hover:bg-[#0C4A4D]"
              >
                <span>Book a demo</span>
                <ArrowRightIcon className="size-[18px] shrink-0" />
              </Link>
              <Link
                href="#glossary"
                className="inline-flex items-center rounded-full border border-[#DCE8E8] bg-white px-7 py-3.5 text-base font-semibold leading-[25.6px] text-[#0C2E30] transition-colors hover:bg-[#F4F8F8]"
              >
                Read the glossary
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
