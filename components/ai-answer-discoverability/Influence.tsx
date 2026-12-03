import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const PANELS = [
  {
    title: "You can",
    color: "#1E7A5C",
    items: [
      "Improve clarity and structure of your content",
      "Strengthen sources and references",
      "Correct inaccuracies on the open web",
    ],
  },
  {
    title: "You can't",
    color: "#B5524F",
    items: [
      "Edit or instruct the model directly",
      "Guarantee a mention or citation",
      "Control what any answer says",
    ],
  },
];

/** Section 4 — Influence, not control (what you can shape — and what you can't) */
export default function Influence() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal className="lg:order-2" delay={120}>
            <div className="flex flex-col gap-4">
              <Eyebrow>Influence, not control</Eyebrow>
              <SplitText as="h2" lines={["What you can shape —", "and what you can't"]} className={H2_FIT} />
              <p className="text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                Honest AI discoverability starts with knowing the limits. You
                can improve the evidence a model draws on; you cannot reach
                inside the model.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PANELS.map(({ title, color, items }) => (
                  <div
                    key={title}
                    className="h-full rounded-[14px] border border-t-[3px] bg-white px-5 pb-6 pt-5"
                    style={{ borderColor: color }}
                  >
                    <p className="text-[15px] font-semibold" style={{ color }}>
                      {title}
                    </p>
                    <ul className="mt-4 flex flex-col gap-3">
                      {items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-[22px] text-[#2F4F52]">
                          <span
                            aria-hidden="true"
                            className="mt-[7px] size-2 shrink-0 rounded-[2px]"
                            style={{ backgroundColor: color }}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:order-1">
            <div className="relative h-[300px] overflow-hidden rounded-[18px] sm:h-[444px]">
              <Image
                src="/images/ai-answer-discoverability/influence-what-you-can-shape.webp"
                alt="Person typing on a laptop showing a bar chart at an outdoor café table"
                fill
                sizes="(max-width: 1024px) 100vw, 592px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
