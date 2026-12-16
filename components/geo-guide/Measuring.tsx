import { Reveal } from "@/components/home";
import {
  AtSignIcon,
  CheckIcon,
  LinkIcon,
  MousePointerClickIcon,
  QuoteIcon,
  TargetIcon,
  XIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, Lines, SplitIntro } from "./ui";

const EVENTS: { icon: IconComponent; title: string; body: string }[] = [
  { icon: AtSignIcon, title: "Mention", body: "Your name appears." },
  { icon: QuoteIcon, title: "Citation", body: "You’re shown as a source." },
  { icon: LinkIcon, title: "Link", body: "The citation is clickable." },
  {
    icon: MousePointerClickIcon,
    title: "Referral",
    body: "Someone actually visits.",
  },
  {
    icon: TargetIcon,
    title: "Conversion",
    body: "They take the action you wanted.",
  },
];

/** Section 08 — MEASURING (A count only tells you what was counted) */
export default function Measuring() {
  return (
    <section
      id="measuring"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          tone="dark"
          eyebrow="08 · Measuring"
          lines={["A count only tells you what", "was counted"]}
          lead={
            <Lines
              lines={[
                "Mentions, citations, links, visits and conversions are different. Each",
                "provider measures some of them, its own way, over its own time",
                "window.",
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
                      {body}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal delay={120}>
          <div className="mt-10 grid grid-cols-1 gap-6 rounded-[20px] border border-white/10 bg-white/[0.05] px-6 py-7 md:grid-cols-[1.25fr_1fr_1fr] md:items-center md:gap-8 lg:mt-[64px] lg:px-7">
            <div>
              <span className="inline-flex rounded-full bg-white/10 px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#F6D7C9]">
                Hypothetical
              </span>
              <p className="mt-3 text-[22px] font-bold leading-[29px] text-white">
                “[N] citations last month”
              </p>
              <p className="mt-1.5 text-[14px] leading-[21px] text-[#A9C2C3]">
                From one provider’s report, for one market.
              </p>
            </div>
            <p className="flex items-start gap-2.5 text-[14.5px] leading-[22px] text-[#B9CFD0]">
              <CheckIcon className="mt-[3px] size-4 shrink-0 text-[#00C8B8]" />
              Tells you: that provider linked to you that often, by its own
              definition.
            </p>
            <p className="flex items-start gap-2.5 text-[14.5px] leading-[22px] text-[#B9CFD0]">
              <XIcon className="mt-[3px] size-4 shrink-0 text-[#F2B9A2]" />
              Doesn’t tell you: visits, sales, other providers or why it
              happened.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
