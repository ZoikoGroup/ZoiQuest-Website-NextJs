import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CheckCircleIcon, ClockIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import { LockIcon } from "@/components/technical-site-audits/icons";
import { FileTextIcon } from "./icons";

const RECORD = [
  ["Source family", "[Approved source]"],
  ["Geography", "[Declared territory]"],
  ["Language", "[Query language]"],
  ["Surface / device", "[Surface · device]"],
  ["Window", "[Collection dates]"],
  ["Rights", "[License / permission]"],
  ["Limitations", "[Known gaps]"],
  ["Release status", "[Observed · Partial · …]"],
];

const GUARANTEES = [
  { Icon: FileTextIcon, title: "Source & rights", text: "Source family and licence disclosed on every observation." },
  { Icon: ClockIcon, title: "Observation window", text: "Dates shown; stale collections block trend lines." },
  { Icon: CheckCircleIcon, title: "Coverage & limits", text: "Sampling gaps and exclusions shown with results." },
  { Icon: LockIcon, title: "Rights & isolation", text: "Tenant and permission checks happen on the server." },
];

const STATES = [
  { label: "Observed", color: "#10735F", title: "Approved source + context", text: "Show date, scope and caveat." },
  { label: "Partial", color: "#946208", title: "Sampling or geography gap", text: "Show denominator and exclusions." },
  { label: "Stale", color: "#946208", title: "Collection older than policy", text: "Show timestamp; block the trend." },
  { label: "Conflicted", color: "#A4501F", title: "Sources disagree", text: "Show both; never resolve silently." },
  { label: "Unsupported", color: "#B03A48", title: "Market or surface not covered", text: "No invented metric or call to action." },
  { label: "Not permitted", color: "#B03A48", title: "Rights or tenant gate failed", text: "Omit the data; audit the attempt." },
];

/** Section 10 — Evidence (evidence you can examine) */
export default function Evidence() {
  return (
    <section id="evidence" className="w-full scroll-mt-24 bg-white px-3 py-12 lg:py-16">
      <div className="mx-auto max-w-[1440px] rounded-[32px] bg-[#F4F8F8] py-14 lg:py-[52px]">
        <div className={`${CONTAINER} lg:px-[52px]`}>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_396px_1fr] lg:gap-12">
            <Reveal>
              <div className="flex flex-col gap-4">
                <Eyebrow>Evidence</Eyebrow>
                <SplitText as="h2" lines={["Evidence you", "can examine"]} className={H2_FIT} />
                <p className="text-[15px] leading-6 text-[#51696B]">
                  Any approved observation shows its source, scope, window,
                  rights and limits—so you trust what you act on, not just a
                  score. This record is a specimen.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-[24px] bg-gradient-to-b from-[#0E4A4F] to-[#07282C] p-6 shadow-[0_30px_60px_-24px_rgba(7,40,44,0.5)]">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold text-white">Observation record</p>
                  <span className="rounded-full border border-[#00C8B8]/40 bg-[#00C8B8]/15 px-2.5 py-1 text-[11px] font-semibold text-[#8FE0D6]">
                    Specimen
                  </span>
                </div>
                <dl className="mt-3">
                  {RECORD.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-t border-white/10 py-3 text-[13px]">
                      <dt className="text-[#B8D6D3]">{k}</dt>
                      <dd className="text-right font-semibold text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <ul className="flex flex-col gap-6">
                {GUARANTEES.map(({ Icon, title, text }) => (
                  <li key={title} className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-[10px] border border-[#DCE8E8] bg-white text-[#0C2E30]">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-[#0C2E30]">{title}</p>
                      <p className="mt-1 text-[15px] leading-6 text-[#51696B]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
            {STATES.map((s, i) => (
              <li key={s.label}>
                <Reveal delay={(i % 2) * 70} className="h-full">
                  <div className="flex h-full items-center gap-5 rounded-[18px] border border-[#DCE8E8] bg-white px-6 py-6">
                    <span
                      className="w-[136px] shrink-0 rounded-[8px] py-2 text-center text-xs font-semibold uppercase tracking-[0.06em] text-white"
                      style={{ backgroundColor: s.color }}
                    >
                      {s.label}
                    </span>
                    <div>
                      <p className="text-lg font-semibold text-[#0C2E30]">{s.title}</p>
                      <p className="mt-0.5 text-[15px] text-[#51696B]">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
