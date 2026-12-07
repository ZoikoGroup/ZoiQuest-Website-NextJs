import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import { SEVERITY } from "@/components/technical-site-audits/data";

const LEVELS = [
  { color: SEVERITY.critical.color, title: "Critical", text: "Strong evidence of blocked or broken discovery." },
  { color: SEVERITY.high.color, title: "High", text: "Evidence-supported, with clear consequences." },
  { color: SEVERITY.medium.color, title: "Medium / Low", text: "Bounded or uncertain; validate first." },
  { color: SEVERITY.none.color, title: "Not evaluated", text: "Insufficient method or access — never a pass." },
];

/** Section 11 — Triage honestly (which failure mode to investigate first) */
export default function Triage() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>Triage honestly</Eyebrow>
            <SplitText as="h2" text="Which failure mode to investigate first" className={H2_FIT} />
            <p className="max-w-[770px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Priority reflects impact, scope and certainty — and when the
              evidence isn&apos;t enough, the view says &quot;not evaluated,&quot;
              never a false green.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {LEVELS.map((l, i) => (
            <Reveal key={l.title} delay={i * 70}>
              <div
                className="h-full rounded-[12px] border border-[#DCE8E8] border-l-[3px] bg-white px-5 py-5"
                style={{ borderLeftColor: l.color }}
              >
                <p className="text-[15px] font-semibold text-[#0C2E30]">{l.title}</p>
                <p className="mt-1 text-[13px] leading-5 text-[#466B6F]">{l.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
