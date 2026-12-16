import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  EyeIcon,
  ListOrderedIcon,
  MousePointerClickIcon,
  PercentIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, Lines, SplitIntro } from "./ui";

const METRICS: { icon: IconComponent; title: string; body: string[] }[] = [
  {
    icon: EyeIcon,
    title: "Impressions",
    body: ["How often a page appeared in results someone", "saw."],
  },
  {
    icon: MousePointerClickIcon,
    title: "Clicks",
    body: ["How often someone clicked through to your site."],
  },
  {
    icon: PercentIcon,
    title: "Click-through rate",
    body: ["Clicks divided by impressions."],
  },
  {
    icon: ListOrderedIcon,
    title: "Average position",
    body: ["A rough average. It moves around a lot."],
  },
];

/** Section 08 — MEASURING RESULTS (Use the search engine's own tools) */
export default function MeasuringResults() {
  return (
    <section
      id="measuring-results"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="08 · Measuring results"
          lines={["Use the search engine’s own", "tools"]}
          lead={
            <Lines
              lines={[
                "Site-owner tools like Google Search Console show how your pages",
                "perform. Compare long enough periods, and remember some data is",
                "always missing or delayed.",
              ]}
            />
          }
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-5 lg:mt-[64px] xl:grid-cols-[1fr_405px] xl:gap-6">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {METRICS.map(({ icon: Icon, title, body }, i) => (
              <li key={title}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="h-full rounded-[16px] border border-[#E3ECEC] bg-white px-6 py-6">
                    <h3 className="flex items-center gap-2.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      <Icon className="size-5 shrink-0 text-[#0A6B66]" />
                      {title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-6 text-[#51696B]">
                      <CardLines lines={body} />
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={160}>
            <div className="relative mx-auto aspect-[405/304] w-full max-w-[405px] overflow-hidden rounded-[20px]">
              <Image
                src="/images/fundamentals/measuring-results-analyst.webp"
                alt="Analyst pointing at performance dashboards on several monitors"
                fill
                sizes="(min-width: 1280px) 405px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
