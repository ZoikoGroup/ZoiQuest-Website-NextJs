import { Reveal, SplitText } from "@/components/home";
import {
  ActivityIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  ClockIcon,
  HelpCircleIcon,
  XIcon,
  type IconComponent,
} from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const STATUSES: { icon: IconComponent; title: string; body: string }[] = [
  { icon: HelpCircleIcon, title: "Unknown", body: "No evidence yet" },
  { icon: CircleDashedIcon, title: "Proposed", body: "Design intent" },
  {
    icon: CircleCheckIcon,
    title: "Verified in scope",
    body: "Signed, dated, bounded",
  },
  { icon: ActivityIcon, title: "Degraded", body: "Partly working" },
  { icon: ClockIcon, title: "Expired", body: "Past its review date" },
  { icon: XIcon, title: "Withdrawn", body: "Removed, with a note" },
];

const FRAMEWORKS = [
  "NIST AI RMF & GenAI Profile",
  "OWASP Top 10 for Agentic Apps",
  "OWASP LLM Top 10",
  "OWASP API Security Top 10",
];

/** Section 08 — Evidence & limitations ("Verified" only comes from signed evidence) */
export default function Evidence() {
  return (
    <section
      id="evidence"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <Eyebrow>Evidence &amp; limitations</Eyebrow>
          <SplitText
            as="h2"
            lines={['"Verified" only comes from signed', "evidence"]}
            className={`mt-[15px] ${H2}`}
          />
          <p className={`mt-4 max-w-[810px] min-[1400px]:max-w-none ${BODY}`}>
            <Lines
              lines={[
                "Design approval can't mark a control as verified. Each claim shows its source, method, date, known gaps",
                "and owner. If its evidence is withheld or expires, the claim is removed.",
              ]}
            />
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-[64px] lg:grid-cols-[1fr_1fr] xl:grid-cols-[605px_1fr]">
          <ul
            aria-label="Evidence statuses"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {STATUSES.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="h-full">
                <Reveal delay={(i % 3) * 60} className="h-full">
                  <div className="h-full min-h-[150px] rounded-[16px] border border-[#E3ECEC] bg-white p-4 sm:min-h-[190px]">
                    <Icon className="size-5 text-[#0A6B66]" />
                    <h3 className="mt-3 text-[17px] font-bold text-[#0C2E30]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-5 text-[#51696B]">
                      {body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={120} className="h-full">
            <div className="h-full rounded-[22px] border border-[#E3ECEC] bg-white p-6 sm:p-7">
              <h3 className="text-[20px] font-bold text-[#0C2E30]">
                Frameworks we reference
              </h3>
              <p className="mt-2 text-[15px] leading-6 text-[#51696B]">
                <Lines
                  lines={[
                    "These guide our risk thinking. They're not certifications, and they don't show",
                    "that ZoiQuest behaves a certain way.",
                  ]}
                />
              </p>
              <ul className="mt-5 flex flex-col gap-2.5">
                {FRAMEWORKS.map((name) => (
                  <li
                    key={name}
                    className="flex items-center justify-between gap-3 rounded-[10px] bg-[#F4F8F8] px-4 py-3.5"
                  >
                    <span className="text-[15px] font-semibold text-[#0C2E30]">
                      {name}
                    </span>
                    <span className="shrink-0 rounded-full border border-[#A9D6D0] bg-white px-2.5 py-0.5 text-[12.5px] font-semibold text-[#0A6B66]">
                      Reference only
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
