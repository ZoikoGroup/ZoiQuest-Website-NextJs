import { Reveal, SplitText } from "@/components/home";
import { H2_FIT_DARK } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import {
  BadgeCheckIcon,
  LayersIcon,
  ListOrderedIcon,
  RouteIcon,
  ScanIcon,
} from "@/components/technical-site-audits/icons";

const STEPS = [
  { Icon: ScanIcon, title: "Discover", text: "Observe what can be fetched, in scope." },
  { Icon: LayersIcon, title: "Classify", text: "By failure class — crawl, index, render, health." },
  { Icon: RouteIcon, title: "Locate", text: "Which pages or sections are affected." },
  { Icon: ListOrderedIcon, title: "Triage", text: "Rank by impact, scope and confidence." },
  { Icon: BadgeCheckIcon, title: "Verify", text: "Confirm a fix with comparable evidence." },
];

/** Section 7 — The workflow (discover, classify, locate, triage, verify) */
export default function Workflow() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow tone="dark">The workflow</Eyebrow>
            <SplitText
              as="h2"
              text="Discover, classify, locate, triage, verify"
              className={H2_FIT_DARK}
            />
            <p className="max-w-[790px] text-lg leading-7 text-[#B8D6D3] sm:text-[20px] sm:leading-[32px]">
              An end-to-end journey that ends with a prioritized list a person
              can act on.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {STEPS.map(({ Icon, title, text }, i) => (
            <li key={title} className="relative">
              <Reveal delay={i * 90} className="h-full">
                <div className="h-full rounded-[16px] border border-white/10 bg-white/[0.05] p-5 transition-colors hover:border-[#00C8B8]/40">
                  <div className="flex items-start justify-between">
                    <span className="flex size-[42px] items-center justify-center rounded-[10px] bg-[#0E4A4F] text-[#00C8B8]">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-xs font-semibold text-white/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-4 text-base font-semibold text-white">{title}</p>
                  <p className="mt-1 text-[13px] leading-[21px] text-[#B8D6D3]">{text}</p>
                </div>
              </Reveal>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-4 top-1/2 hidden h-px w-4 bg-white/15 lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
