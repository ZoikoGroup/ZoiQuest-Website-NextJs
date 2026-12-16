import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  BugIcon,
  CompassIcon,
  LibraryIcon,
  ListOrderedIcon,
  MonitorIcon,
  PanelTopIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, Lines, SplitIntro } from "./ui";

const STAGES: { icon: IconComponent; title: string; body: string[] }[] = [
  {
    icon: CompassIcon,
    title: "Discover",
    body: ["The engine learns a page exists,", "through links or a sitemap."],
  },
  {
    icon: BugIcon,
    title: "Crawl",
    body: ["A bot fetches the page, if it's allowed", "to."],
  },
  {
    icon: MonitorIcon,
    title: "Render",
    body: ["The page is processed, including", "scripts, to see its content."],
  },
  {
    icon: LibraryIcon,
    title: "Index",
    body: ["The page may be stored. Not every", "page is."],
  },
  {
    icon: ListOrderedIcon,
    title: "Rank",
    body: ["For each search, the engine picks the", "most relevant stored pages."],
  },
  {
    icon: PanelTopIcon,
    title: "Appear",
    body: [
      "The result is shown, with a title and",
      "snippet the engine chooses.",
    ],
  },
];

/** Section 02 — HOW SEARCH WORKS (Six stages, and any can stop a page) */
export default function HowSearchWorks() {
  return (
    <section
      id="how-search-works"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          tone="dark"
          eyebrow="02 · How search works"
          lines={["Six stages, and any can stop", "a page"]}
          lead={
            <Lines
              lines={[
                "Each stage is separate. A page can be discovered but not crawled, or",
                "crawled but not indexed. Nothing moves to the next stage",
                "automatically.",
              ]}
            />
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-3 lg:mt-[64px] xl:grid-cols-[1fr_306px]">
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {STAGES.map(({ icon: Icon, title, body }, i) => {
              const last = i === STAGES.length - 1;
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

          <Reveal delay={200} className="hidden h-full xl:block">
            <div className="relative h-full min-h-[386px] w-full overflow-hidden rounded-[16px]">
              <Image
                src="/images/fundamentals/how-search-works-site-diagram.webp"
                alt="Person at a laptop reviewing a website structure diagram"
                fill
                sizes="306px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
