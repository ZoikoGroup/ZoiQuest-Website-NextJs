import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/home";
import { ArrowLink, ImageBanner, IMG, Section, SectionHead } from "./ui";

/** Section 20 — Export readiness (formats we propose, not promise) */
export function ExportFormats() {
  const formats = [
    { name: "DOCX", text: "Editable narrative." },
    { name: "PDF", text: "Fixed layout for review." },
    { name: "PPTX", text: "Board-style walkthrough." },
  ];

  return (
    <Section bg="tint">
      <SectionHead
        eyebrow="Export readiness"
        lines={["Formats we propose, not", "promise"]}
        intro={[
          "A tagged PDF would be offered only if available. Charts always",
          "come with a text and table alternative.",
        ]}
      />
      <Reveal delay={80}>
        <div className="mt-12 lg:mt-16">
          <ImageBanner
            src={`${IMG}/export-formats-banner.webp`}
            alt="A woman holding a clipboard beside a board of printed charts"
          />
        </div>
      </Reveal>
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_258px]">
        {formats.map((f, i) => (
          <Reveal key={f.name} delay={i * 80} className="h-full">
            <div className="flex h-full min-h-[198px] flex-col rounded-[20px] border border-[#DCE8E8] bg-white p-7">
              <p className="text-[32px] font-bold leading-10 text-[#0C2E30]">{f.name}</p>
              <p className="mt-3 text-[15px] leading-6 text-[#51696B]">{f.text}</p>
              <p className="mt-auto pt-6 text-xs font-bold uppercase tracking-[1.6px] text-[#0A6B66]">
                Proposed
              </p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={240} className="h-full">
          <div className="relative h-[198px] overflow-hidden rounded-[20px] lg:h-full">
            <Image
              src={`${IMG}/export-formats-laptop.webp`}
              alt="A laptop and an open notebook with a pen on a white desk"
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

/** Section 21 — Privacy and method (what this page leaves out, and where the method lives) */
export function PrivacyMethod() {
  return (
    <Section bg="tint">
      <SectionHead
        layout="center"
        eyebrow="Privacy and method"
        lines={["What this page leaves out, and where the method lives"]}
      />
      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
        <Reveal className="h-full">
          <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white">
            <div className="relative h-[220px] sm:h-[240px]">
              <Image
                src={`${IMG}/privacy-data-rights.webp`}
                alt="A pen pointing at a ring chart on a clipboard beside a laptop and printouts"
                fill
                sizes="(max-width: 1024px) 100vw, 608px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-2 p-7">
              <h3 className="text-xl font-bold leading-7 text-[#0C2E30]">Privacy and data rights</h3>
              <p className="text-[15px] leading-6 text-[#51696B]">
                This page excludes private and unlicensed material. Analytics are consent-gated and never include a client name, recipient or report data.
              </p>
            </div>
          </article>
        </Reveal>
        <Reveal delay={100} className="h-full">
          <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white">
            <div className="relative h-[220px] sm:h-[240px]">
              <Image
                src={`${IMG}/methodology-reviewing-charts.webp`}
                alt="A woman in a blazer reading a printed bar chart at a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 608px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-2 p-7">
              <h3 className="text-xl font-bold leading-7 text-[#0C2E30]">Source methodology</h3>
              <p className="text-[15px] leading-6 text-[#51696B]">
                Published method, panel, exclusions and a sampling caveat come first, before any public claim about a result.
              </p>
              <div className="pt-2">
                <ArrowLink href="/#data-methodology">Read the methodology</ArrowLink>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}

/** Section 23 — Related use cases (keep exploring Measure & Report) */
export function RelatedUseCases() {
  const items = [
    {
      title: "Compare countries",
      text: "See markets side by side without mixing language and country.",
      href: "/compare-countries",
      image: `${IMG}/related-compare-countries.webp`,
    },
    {
      title: "Explain visibility changes",
      text: "Trace an observed shift to its source and possible explanations.",
      href: "/explain-visibility-changes",
      image: `${IMG}/related-explain-visibility.webp`,
    },
  ];

  return (
    <Section bg="tint">
      <SectionHead eyebrow="Related use cases" lines={["Keep exploring Measure & Report"]} />
      <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 100} className="h-full">
            <Link
              href={it.href}
              className="group grid h-full grid-cols-[120px_1fr] overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(8,41,46,0.35)] sm:grid-cols-[200px_1fr]"
            >
              <div className="relative min-h-[220px]">
                <Image src={it.image} alt="" fill sizes="200px" className="object-cover" />
              </div>
              <div className="flex flex-col gap-2 p-6 sm:p-7">
                <h3 className="text-xl font-bold leading-7 text-[#0C2E30]">{it.title}</h3>
                <p className="text-[15px] leading-6 text-[#51696B]">{it.text}</p>
                <span className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-[#0C3B3E] group-hover:text-[#0A6B66]">
                  Open
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
