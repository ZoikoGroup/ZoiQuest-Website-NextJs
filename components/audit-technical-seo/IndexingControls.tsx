import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import { DatabaseIcon, LinkIcon, ScanIcon } from "@/components/technical-site-audits/icons";

const CONTROLS = [
  { Icon: ScanIcon, term: "robots.txt", text: "controls crawling — not indexing." },
  { Icon: DatabaseIcon, term: "noindex", text: "asks to keep a page out of the index." },
  { Icon: LinkIcon, term: "canonical", text: "suggests a preferred URL — a hint, not a rule." },
];

/** Section 5 — Three controls, three jobs (robots.txt, noindex, canonical) */
export default function IndexingControls() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex flex-col gap-4">
              <Eyebrow>Three controls, three jobs</Eyebrow>
              <SplitText
                as="h2"
                lines={["robots.txt, noindex and", "canonical do different", "things"]}
                className={H2_FIT}
              />
              <p className="text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                They&apos;re constantly mixed up — and the wrong one is a classic
                self-inflicted wound. Blocking crawling isn&apos;t the same as
                preventing indexing, and a canonical is only a hint.
              </p>
              <ul className="mt-4 flex flex-col gap-3.5">
                {CONTROLS.map(({ Icon, term, text }) => (
                  <li key={term} className="flex items-start gap-3 text-[15px] leading-6 text-[#2F4F52]">
                    <Icon className="mt-0.5 size-5 shrink-0 text-[#00B3A4]" />
                    <span>
                      <code className="mr-2 font-sans font-semibold text-[#0C2E30]">{term}</code>
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative h-[300px] overflow-hidden rounded-[18px] sm:h-[444px]">
              <Image
                src="/images/audit-technical-seo/robots-noindex-canonical.webp"
                alt="Colleagues reviewing a laptop dashboard and printed reports at a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 592px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
