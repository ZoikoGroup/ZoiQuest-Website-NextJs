import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import {
  FingerprintIcon,
  TagIcon,
  UserIcon,
  type IconComponent,
} from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const TRAITS: { icon: IconComponent; text: string }[] = [
  { icon: FingerprintIcon, text: "Original information others can’t copy" },
  { icon: UserIcon, text: "A real, named author or organization" },
  { icon: TagIcon, text: "Consistent names for people, products and places" },
];

const WORKSHEET = [
  {
    term: "Claim",
    detail: "Our 2026 survey found most readers check sources on mobile.",
  },
  { term: "How we know", detail: "Survey of [N] readers, method linked." },
  { term: "Date", detail: "Collected [MONTH YEAR]." },
  { term: "Uncertainty", detail: "One country; self-reported answers." },
];

/** Section 04 — BETTER SOURCES (Be the source worth citing) */
export default function BetterSources() {
  return (
    <section
      id="better-sources"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_minmax(0,678px)] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>04 · Better sources</Eyebrow>
            <SplitText
              as="h2"
              lines={["Be the source worth", "citing"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Show what’s original, how you know it, when it was true and",
                  "what’s still uncertain. That helps readers, and any system that",
                  "summarizes you.",
                ]}
              />
            </p>
          </Reveal>

          <Reveal delay={60}>
            <ul className="mt-6 space-y-2.5">
              {TRAITS.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-start gap-3 text-[15px] leading-[23px] text-[#0C2E30]"
                >
                  <Icon className="mt-[3px] size-[17px] shrink-0 text-[#0A6B66]" />
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mt-7 aspect-[498/281] w-full max-w-[498px] overflow-hidden rounded-[20px]">
              <Image
                src="/images/geo-guide/better-sources-laptop.webp"
                alt="Hands typing on a laptop at a dark desk"
                fill
                sizes="(min-width: 1280px) 498px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <figure className="rounded-[24px] border border-[#E3ECEC] bg-white px-6 pb-7 pt-7 shadow-[0_24px_60px_rgba(12,46,48,0.08)] sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#51696B]">
                Source worksheet · One claim
              </p>
              <span className="shrink-0 rounded-full bg-[#FCEBE4] px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#8A3B1C]">
                Illustrative
              </span>
            </div>
            <h3 className="mt-4 text-[20px] font-bold leading-[27px] text-[#0C2E30]">
              Make every claim checkable
            </h3>

            <dl className="mt-4">
              {WORKSHEET.map(({ term, detail }) => (
                <div
                  key={term}
                  className="grid grid-cols-1 gap-1 border-t border-[#E3ECEC] py-4 sm:grid-cols-[144px_1fr] sm:gap-4"
                >
                  <dt className="text-[15px] font-bold leading-6 text-[#0A6B66]">
                    {term}
                  </dt>
                  <dd className="text-[15px] leading-6 text-[#0C2E30]">
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>

            <figcaption className="border-t border-[#E3ECEC] pt-4 text-[13px] leading-5 text-[#51696B]">
              A made-up example for teaching. It describes no real survey.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
