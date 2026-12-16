import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import {
  BanIcon,
  CircleCheckIcon,
  ShuffleIcon,
  type IconComponent,
} from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const POINTS: { icon: IconComponent; title: string; body: string }[] = [
  {
    icon: CircleCheckIcon,
    title: "Only mark up what's visible",
    body: "Markup must match the content people can see on the page.",
  },
  {
    icon: ShuffleIcon,
    title: "Results vary",
    body: 'By person, place, device and time. There\'s no single "real" position.',
  },
  {
    icon: BanIcon,
    title: "Valid isn't guaranteed",
    body: "Correct markup makes a page eligible. It doesn't promise a rich result.",
  },
];

/** Section 07 — SEARCH APPEARANCE (You can influence it, not control it) */
export default function SearchAppearance() {
  return (
    <section
      id="search-appearance"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[528px_1fr] xl:gap-16`}
      >
        <Reveal className="order-2 xl:order-1">
          <div className="relative mx-auto aspect-[528/422] w-full max-w-[528px] overflow-hidden rounded-[20px]">
            <Image
              src="/images/fundamentals/search-appearance-analyst.webp"
              alt="Analyst seated at a desk in front of a monitor showing charts"
              fill
              sizes="(min-width: 1280px) 528px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="order-1 xl:order-2">
          <Reveal>
            <Eyebrow>07 · Search appearance</Eyebrow>
            <SplitText
              as="h2"
              lines={["You can influence it, not", "control it"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Structured data describes your page in a format search engines can read. It can",
                  "make a page eligible for richer results, like star ratings or event dates.",
                ]}
              />
            </p>
          </Reveal>

          <ul className="mt-9 space-y-3">
            {POINTS.map(({ icon: Icon, title, body }, i) => (
              <li key={title}>
                <Reveal delay={i * 60}>
                  <div className="flex items-start gap-3 rounded-[14px] border border-[#DCE8E9] bg-white px-5 py-4">
                    <Icon className="mt-[3px] size-[18px] shrink-0 text-[#0A6B66]" />
                    <div>
                      <h3 className="text-[16px] font-bold leading-6 text-[#0C2E30]">
                        {title}
                      </h3>
                      <p className="text-[14px] leading-[22px] text-[#51696B]">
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
