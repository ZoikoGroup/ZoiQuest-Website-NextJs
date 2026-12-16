import { Reveal } from "@/components/home";
import {
  AtSignIcon,
  InfoIcon,
  MousePointerClickIcon,
  PanelTopIcon,
  QuoteIcon,
  TargetIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, Lines, SplitIntro } from "./ui";

const EVENTS: { icon: IconComponent; title: string; body: string[] }[] = [
  {
    icon: PanelTopIcon,
    title: "Appearance",
    body: ["Your page shows up in an", "answer."],
  },
  {
    icon: QuoteIcon,
    title: "Citation",
    body: ["Your page is linked as a", "source."],
  },
  {
    icon: AtSignIcon,
    title: "Mention",
    body: ["Your brand is named, linked", "or not."],
  },
  {
    icon: MousePointerClickIcon,
    title: "Visit",
    body: ["Someone clicks through to", "your site."],
  },
  {
    icon: TargetIcon,
    title: "Outcome",
    body: ["They do what you hoped,", "like sign up."],
  },
];

/** Section 09 — MEASURING (Five different things, measured separately) */
export default function Measuring() {
  return (
    <section
      id="measuring"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          tone="dark"
          eyebrow="09 · Measuring"
          lines={["Five different things,", "measured separately"]}
          lead={
            <Lines
              lines={[
                "Each is a separate event. Some providers report some of them; many",
                "report none. Note dates, gaps and definitions.",
              ]}
            />
          }
        />

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3 xl:grid-cols-5">
          {EVENTS.map(({ icon: Icon, title, body }, i) => {
            const last = i === EVENTS.length - 1;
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
                    <p className="mt-2.5 text-[14.5px] leading-[23px] text-[#B9CFD0]">
                      <CardLines lines={body} />
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal delay={120}>
          <p className="mt-10 flex items-start gap-3 text-[14.5px] leading-[22px] text-[#B9CFD0] lg:mt-[56px]">
            <InfoIcon className="mt-0.5 size-[17px] shrink-0 text-[#00C8B8]" />
            A one-off test of a single question is a sample, not a ranking.
            Answers change between runs.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
