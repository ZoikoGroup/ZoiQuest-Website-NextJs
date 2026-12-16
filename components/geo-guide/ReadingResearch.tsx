import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import {
  CalendarClockIcon,
  FlaskIcon,
  GitBranchIcon,
  ShuffleIcon,
  type IconComponent,
} from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const CAVEATS: { icon: IconComponent; title: string; body: string }[] = [
  {
    icon: FlaskIcon,
    title: "Lab conditions",
    body: "Tests often use set prompts and models, unlike real use.",
  },
  {
    icon: ShuffleIcon,
    title: "Prompt sensitivity",
    body: "Small wording changes can shift results a lot.",
  },
  {
    icon: GitBranchIcon,
    title: "Hard attribution",
    body: "It’s difficult to say which change caused which effect.",
  },
  {
    icon: CalendarClockIcon,
    title: "Fast change",
    body: "Models update, so older findings may no longer hold.",
  },
];

/** Section 07 — READING RESEARCH (Promising studies, careful reading) */
export default function ReadingResearch() {
  return (
    <section
      id="reading-research"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_528px] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>07 · Reading research</Eyebrow>
            <SplitText
              as="h2"
              lines={["Promising studies, careful", "reading"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Some GEO studies, like the 2024 paper that coined the term, report gains in",
                  "controlled tests. Your results may differ. Never treat a study’s percentage as a",
                  "promise for your site.",
                ]}
              />
            </p>
          </Reveal>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {CAVEATS.map(({ icon: Icon, title, body }, i) => (
              <li key={title}>
                <Reveal delay={i * 60} className="h-full">
                  <div className="flex h-full items-start gap-2.5 rounded-[14px] border border-[#DCE8E9] bg-white px-5 py-4">
                    <Icon className="mt-[3px] size-[17px] shrink-0 text-[#0A6B66]" />
                    <div>
                      <h3 className="text-[16px] font-bold leading-6 text-[#0C2E30]">
                        {title}
                      </h3>
                      <p className="text-[14px] leading-[21px] text-[#51696B]">
                        {body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal delay={120}>
          <div className="relative mx-auto aspect-square w-full max-w-[528px] overflow-hidden rounded-[20px]">
            <Image
              src="/images/geo-guide/reading-research.webp"
              alt="Man reading a book beside a lamp with a laptop on his lap"
              fill
              sizes="(min-width: 1280px) 528px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
