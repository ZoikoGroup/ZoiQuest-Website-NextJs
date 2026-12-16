import { Reveal } from "@/components/home";
import {
  FolderSearchIcon,
  FunnelIcon,
  MessageQuestionIcon,
  QuoteIcon,
  SparklesIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, Lines, SplitIntro } from "./ui";

const STEPS: { icon: IconComponent; title: string; body: string }[] = [
  {
    icon: MessageQuestionIcon,
    title: "Question",
    body: "Asked in natural language.",
  },
  {
    icon: FolderSearchIcon,
    title: "Maybe retrieval",
    body: "Only some systems look up sources.",
  },
  {
    icon: FunnelIcon,
    title: "Evidence chosen",
    body: "How sources are picked is mostly unknown.",
  },
  {
    icon: SparklesIcon,
    title: "Answer written",
    body: "Wording varies run to run.",
  },
  {
    icon: QuoteIcon,
    title: "Maybe cited",
    body: "Sources are linked only sometimes.",
  },
];

/** Section 02 — HOW AI FINDS ANSWERS (Many paths, few certainties) */
export default function HowAiFindsAnswers() {
  return (
    <section
      id="how-ai-finds-answers"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          tone="dark"
          eyebrow="02 · How AI finds answers"
          lines={["Many paths, few certainties"]}
          lead={
            <Lines
              lines={[
                "A general model. Some systems look things up live. Others answer",
                "from what they learned in training, with no lookup at all.",
              ]}
            />
          }
        />

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, body }, i) => {
            const last = i === STEPS.length - 1;
            return (
              <li key={title} className="h-full">
                <Reveal delay={i * 60} className="h-full">
                  <div
                    className={`flex h-full min-h-[174px] flex-col rounded-[16px] border p-5 ${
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
                    <p className="mt-1.5 max-w-[300px] text-[14.5px] leading-[23px] text-[#A9C2C3]">
                      {body}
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
