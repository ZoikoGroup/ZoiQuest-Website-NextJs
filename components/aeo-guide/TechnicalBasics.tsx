import { Reveal } from "@/components/home";
import {
  BotIcon,
  DoorOpenIcon,
  LibraryIcon,
  SlidersIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, Lines, SplitIntro } from "./ui";

const BASICS: { icon: IconComponent; title: string; body: string[] }[] = [
  {
    icon: DoorOpenIcon,
    title: "Publicly reachable",
    body: ["No login wall on the content you", "want found."],
  },
  {
    icon: LibraryIcon,
    title: "Crawlable & indexable",
    body: ["The same basics as SEO still apply."],
  },
  {
    icon: SlidersIcon,
    title: "Snippet controls",
    body: ["Some providers let you limit how", "text is shown. Check their docs."],
  },
  {
    icon: BotIcon,
    title: "Crawler access",
    body: [
      "Each provider names its own",
      "crawlers. Search and training bots",
      "differ.",
    ],
  },
];

/** Section 06 — TECHNICAL BASICS (Answer engines still need to reach your page) */
export default function TechnicalBasics() {
  return (
    <section
      id="technical-basics"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="06 · Technical basics"
          lines={["Answer engines still need to", "reach your page"]}
          lead={
            <Lines
              lines={[
                "There's no special AI-only setup. Good technical SEO is the",
                "foundation.",
              ]}
            />
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] xl:grid-cols-4">
          {BASICS.map(({ icon: Icon, title, body }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="h-full rounded-[18px] border border-[#DCE8E9] bg-white px-6 pb-8 pt-6">
                  <h3 className="flex items-center gap-2.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                    <Icon className="size-5 shrink-0 text-[#0A6B66]" />
                    {title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[23px] text-[#51696B]">
                    <CardLines lines={body} />
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
