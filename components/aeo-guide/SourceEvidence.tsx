import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import {
  CalendarIcon,
  CircleCheckIcon,
  HistoryIcon,
  LinkIcon,
  type IconComponent,
} from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const PRACTICES: { icon: IconComponent; title: string; body: string }[] = [
  {
    icon: CircleCheckIcon,
    title: "Original claims",
    body: "Say what you found yourself.",
  },
  {
    icon: LinkIcon,
    title: "Linked sources",
    body: "Point to the original, not a copy.",
  },
  {
    icon: CalendarIcon,
    title: "Honest dates",
    body: "When it was true, and last checked.",
  },
  {
    icon: HistoryIcon,
    title: "Visible corrections",
    body: "Fix errors openly, with a note.",
  },
];

/** Section 04 — SOURCE EVIDENCE (Make every claim easy to check) */
export default function SourceEvidence() {
  return (
    <section
      id="source-evidence"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[528px_1fr] xl:gap-16`}
      >
        <Reveal className="order-2 xl:order-1">
          <div className="relative mx-auto aspect-[528/422] w-full max-w-[528px] overflow-hidden rounded-[20px]">
            <Image
              src="/images/aeo-guide/source-evidence-colleagues.webp"
              alt="Two colleagues checking information together on a laptop"
              fill
              sizes="(min-width: 1280px) 528px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="order-1 xl:order-2">
          <Reveal>
            <Eyebrow>04 · Source evidence</Eyebrow>
            <SplitText
              as="h2"
              lines={["Make every claim easy to", "check"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Trustworthy answers come from trustworthy pages. Show where facts come from,",
                  "when they were true and what changed.",
                ]}
              />
            </p>
          </Reveal>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PRACTICES.map(({ icon: Icon, title, body }, i) => (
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
      </div>
    </section>
  );
}
