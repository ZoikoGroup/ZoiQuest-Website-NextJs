import { Reveal, SplitText } from "@/components/home";
import {
  HeadingIcon,
  RulerIcon,
  TriangleAlertIcon,
  type IconComponent,
} from "./icons";
import { BODY, CONTAINER, CardLines, Eyebrow, H2, Lines } from "./ui";

const TIPS: { icon: IconComponent; text: string }[] = [
  { icon: HeadingIcon, text: "Put the question in a real heading" },
  { icon: RulerIcon, text: "No fixed length. Be as long as the answer needs" },
  { icon: TriangleAlertIcon, text: "Say what you don't know" },
];

const PILL = {
  teal: "bg-[#DDF3F0] text-[#0A6B66]",
  slate: "bg-[#E6EEEE] text-[#2F5457]",
  amber: "bg-[#FFF0C7] text-[#7A5A12]",
  grey: "bg-[#EEF2F2] text-[#51696B]",
};

/** An example answer, labelled part by part. Placeholders are intentional. */
const PARTS: { label: string; tone: keyof typeof PILL; text: string[] }[] = [
  {
    label: "Direct answer",
    tone: "teal",
    text: [
      "Water most succulents every 2–3 weeks in summer, and less in",
      "winter.",
    ],
  },
  {
    label: "Context",
    tone: "slate",
    text: ["Soil should dry out completely between waterings."],
  },
  {
    label: "Limits",
    tone: "amber",
    text: ["Indoor plants, pot size and humidity change this a lot."],
  },
  {
    label: "Source",
    tone: "grey",
    text: ["[GARDENING SOURCE], checked [DATE]."],
  },
  {
    label: "Next step",
    tone: "slate",
    text: ["See our guide to spotting overwatering."],
  },
];

/** Section 05 — WRITING GOOD ANSWERS (Answer first, then explain) */
export default function WritingAnswers() {
  return (
    <section
      id="writing-answers"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_678px] xl:gap-14`}
      >
        <div>
          <Reveal>
            <Eyebrow>05 · Writing good answers</Eyebrow>
            <SplitText
              as="h2"
              lines={["Answer first, then", "explain"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Lead with a direct, accurate answer. Then add context, limits,",
                  "sources and what to do next. Write for the reader, not for a word",
                  "count.",
                ]}
              />
            </p>
          </Reveal>

          <Reveal delay={80}>
            <ul className="mt-6 space-y-3">
              {TIPS.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 text-[15px] leading-6 text-[#0C2E30]"
                >
                  <Icon className="size-[18px] shrink-0 text-[#0A6B66]" />
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <figure className="rounded-[24px] border border-[#E3ECEC] bg-white px-6 pb-4 pt-7 shadow-[0_24px_48px_rgba(12,46,48,0.08)] sm:px-8">
            <figcaption className="pb-4 text-[19px] font-bold leading-[26px] text-[#0C2E30] sm:text-[21px]">
              How often should I water succulents?
            </figcaption>
            <dl>
              {PARTS.map(({ label, tone, text }) => (
                <div
                  key={label}
                  className="grid grid-cols-1 gap-2 border-t border-[#E3ECEC] py-4 sm:grid-cols-[144px_1fr] sm:gap-4"
                >
                  <dt>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[12px] font-bold ${PILL[tone]}`}
                    >
                      {label}
                    </span>
                  </dt>
                  <dd className="text-[15px] leading-[23px] text-[#0C2E30]">
                    <CardLines lines={text} />
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
