import { Reveal, SplitText } from "@/components/home";
import {
  FolderSearchIcon,
  MessageQuestionIcon,
  QuoteIcon,
  ScanEyeIcon,
  SparklesIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, Eyebrow, H2_DARK } from "./ui";

const STEPS: { icon: IconComponent; title: string; body: string[] }[] = [
  {
    icon: MessageQuestionIcon,
    title: "Question",
    body: ["Someone asks in their own words."],
  },
  {
    icon: FolderSearchIcon,
    title: "Retrieval",
    body: ["Some systems look up pages.", "Others rely on what they learned."],
  },
  {
    icon: SparklesIcon,
    title: "Answer",
    body: ["The system writes or selects a", "response."],
  },
  {
    icon: QuoteIcon,
    title: "Citation",
    body: ["It may link to sources it drew on."],
  },
  {
    icon: ScanEyeIcon,
    title: "You verify",
    body: ["Open the source and check it", "yourself."],
  },
];

/** Section 03 — HOW ANSWERS FORM (From question to answer, in general terms) */
export default function HowAnswersForm() {
  return (
    <section
      id="how-answers-form"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <Eyebrow tone="dark">03 · How answers form</Eyebrow>
          <SplitText
            as="h2"
            lines={["From question to answer, in", "general terms"]}
            className={`mt-[15px] ${H2_DARK}`}
          />
        </Reveal>

        {/* Three columns, left-aligned, about two thirds of the width. */}
        <ol className="mt-12 grid max-w-[972px] grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, body }, i) => {
            const last = i === STEPS.length - 1;
            return (
              <li key={title} className="h-full">
                <Reveal delay={i * 60} className="h-full">
                  <div
                    className={`flex h-full flex-col rounded-[16px] border p-5 ${
                      last
                        ? "border-[#1C6B70] bg-[#10535A]"
                        : "border-white/10 bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`flex size-11 items-center justify-center rounded-[10px] ${
                          last
                            ? "bg-white/15 text-white"
                            : "bg-[#10474D] text-[#5BE3D6]"
                        }`}
                      >
                        <Icon className="size-5" />
                      </span>
                      <span
                        className={`text-[13px] font-bold ${
                          last ? "text-white" : "text-white/55"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[19px] font-bold leading-[25.95px] text-white">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[23px] text-[#A9C2C3]">
                      <CardLines lines={body} />
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
