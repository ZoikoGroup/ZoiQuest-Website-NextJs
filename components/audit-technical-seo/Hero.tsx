import Image from "next/image";
import { SplitText } from "@/components/home";
import { EvidenceIcon } from "@/components/rank-tracking/icons";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { SEVERITY } from "@/components/technical-site-audits/data";
import { DatabaseIcon, ListOrderedIcon, ScanIcon } from "@/components/technical-site-audits/icons";

const NAV = ["Overview", "Crawl", "Index", "Rendering", "Health"];

const FINDINGS = [
  { issue: "Blocked by robots.txt", meta: "Crawl · observed", level: "critical" },
  { issue: "noindex on key page", meta: "Index · observed", level: "high" },
  { issue: "Redirect chain", meta: "Architecture · observed", level: "medium" },
  { issue: "Soft-404 candidate", meta: "Duplication · observed", level: "none" },
] as const;

const CHAIN = ["Crawl", "Fetch", "Index", "Render", "Rank"];
const CARRIES = ["Class", "Scope", "Evidence", "Confidence"];

const FEATURES = [
  { Icon: ScanIcon, title: "Crawl access & fetch" },
  { Icon: DatabaseIcon, title: "Indexing signals" },
  { Icon: ListOrderedIcon, title: "Triage by priority" },
  { Icon: EvidenceIcon, title: "Evidence on every finding" },
];

/** Synthetic site-audit window — illustration only, never real scan data. */
function AuditWindow() {
  return (
    <div
      className="animate-zq-fade-up w-full max-w-[550px] rounded-[24px] border border-white/10 bg-white/[0.06] p-3 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.5)] sm:p-4"
      style={{ animationDelay: "200ms" }}
    >
      <div className="overflow-hidden rounded-[14px] bg-white">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-[#E6EFEF] px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-[#E8A09B]" />
            <span className="size-2 rounded-full bg-[#E8CF8F]" />
            <span className="size-2 rounded-full bg-[#8FD3B8]" />
          </div>
          <span className="mx-auto truncate rounded-full border border-[#E6EFEF] px-4 py-0.5 text-[10px] text-[#6B8689]">
            app.zoiquest.com / site-audit
          </span>
          <span className="shrink-0 rounded-full bg-[#E3F5F3] px-2.5 py-0.5 text-[10px] font-semibold text-[#0C2E30]">
            Illustration only
          </span>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden w-[110px] shrink-0 bg-[#F0F4F4] px-3 py-4 sm:block">
            <p className="text-[15px] font-bold tracking-[-0.02em] text-[#0C2E30]">ZoiQuest</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {NAV.map((item, i) => (
                <li
                  key={item}
                  className={`flex items-center gap-2 rounded-md px-2 py-1 text-[11px] ${
                    i === 0 ? "bg-[#DDF2EF] font-semibold text-[#0C2E30]" : "text-[#2F4F52]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${i === 0 ? "bg-[#00B3A4]" : "bg-[#466B6F]"}`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          {/* Main panel */}
          <div className="min-w-0 flex-1 p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-semibold text-[#0C2E30]">Site audit</p>
              <span className="rounded-full bg-[#E3F5F3] px-3 py-0.5 text-[10px] font-semibold text-[#0C2E30]">
                synthetic
              </span>
            </div>

            <ul className="mt-3 flex flex-col gap-1.5">
              {FINDINGS.map((f) => {
                const sev = SEVERITY[f.level];
                return (
                  <li
                    key={f.issue}
                    className="flex items-center justify-between gap-3 overflow-hidden rounded-lg border border-[#E6EFEF] pr-3"
                  >
                    <div className="flex items-stretch gap-3">
                      <span className="w-[3px] self-stretch" style={{ backgroundColor: sev.color }} />
                      <div className="py-1.5">
                        <p className="text-[12px] font-semibold text-[#0C2E30]">{f.issue}</p>
                        <p className="text-[10px] text-[#8FA9AB]">{f.meta}</p>
                      </div>
                    </div>
                    <span
                      className="shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold"
                      style={{ color: sev.text, borderColor: sev.border, backgroundColor: sev.bg }}
                    >
                      {sev.label}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 rounded-lg border border-[#E6EFEF] bg-[#F4F8F8] px-3 py-2">
              <p className="text-[11px] font-semibold text-[#0C2E30]">Discovery</p>
              <div className="mt-1.5 flex items-center gap-1">
                {CHAIN.map((step, i) => (
                  <div key={step} className="flex flex-1 items-center gap-1">
                    <span className="flex-1 rounded-full border border-[#DCE8E8] bg-white py-0.5 text-center text-[9px] text-[#466B6F]">
                      {step}
                    </span>
                    {i < CHAIN.length - 1 && (
                      <span aria-hidden="true" className="text-[9px] text-[#9ED3CF]">
                        ·
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2 rounded-lg bg-[#07282C] px-3 py-2">
              <p className="text-[11px] font-semibold text-[#8FE0D6]">Every finding carries</p>
              <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                {CARRIES.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-white/10 py-0.5 text-center text-[9px] text-[#CFE7E4]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Section 1 — Hero (find what holds your site back from discovery) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0A3A3E] lg:rounded-b-[80px]">
      <Image
        src="/images/audit-technical-seo/hero-background-city-night.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#0A3A3E]/[0.92]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pb-[72px] lg:pt-[120px]">
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_550px] xl:gap-10">
          <div className="flex flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#8FE0D6]">
              Use case · Search intelligence
            </p>
            <SplitText
              as="h1"
              immediate
              lines={["Find what", "holds your site", "back from", "discovery."]}
              className="text-[36px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px] xl:text-[60px] xl:leading-[1.04] min-[1440px]:text-[72px] min-[1440px]:leading-[76px] [&>span]:whitespace-nowrap [&>span:nth-child(n+3)]:text-[#00C8B8]"
            />
            <p
              className="animate-zq-fade-up max-w-[610px] text-lg leading-7 text-[#CFE7E4] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "260ms" }}
            >
              Understand the issues that keep pages from being found — crawl
              access, indexing signals and site health — and triage what to
              investigate first.
            </p>
            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-3"
              style={{ animationDelay: "380ms" }}
            >
              <PrimaryButton href="/#platform">Explore the platform</PrimaryButton>
              <GhostButton href="/#book-demo">Book a demo</GhostButton>
            </div>
          </div>

          <div className="flex justify-center xl:justify-end">
            <AuditWindow />
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8 lg:pt-10">
          {FEATURES.map(({ Icon, title }) => (
            <li key={title} className="flex items-center gap-3">
              <Icon className="size-[22px] shrink-0 text-[#00C8B8]" />
              <p className="text-[15px] font-semibold leading-6 text-white">{title}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
