import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import {
  CheckIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  MinusIcon,
} from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const COLUMNS = [
  {
    yours: true,
    label: "You control",
    points: [
      "Whether your pages are public",
      "Which crawlers you allow",
      "How accurate and clear your content is",
      "How you present sources and dates",
    ],
  },
  {
    yours: false,
    label: "You don’t control",
    points: [
      "Whether a system uses your page",
      "How it summarizes you",
      "Whether it links to you",
      "Which answer a person sees",
    ],
  },
];

/** Section 05 — ACCESS & CONTROL (Know what's in your hands) */
export default function AccessControl() {
  return (
    <section
      id="access-control"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_528px] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>05 · Access & control</Eyebrow>
            <SplitText
              as="h2"
              lines={["Know what’s in your hands"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Allowing a crawler doesn’t mean you’ll appear in answers. Blocking one may keep",
                  "you out of some answers, depending on the provider.",
                ]}
              />
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {COLUMNS.map(({ yours, label, points }, i) => {
              const HeadIcon = yours ? CircleCheckIcon : CircleDashedIcon;
              const PointIcon = yours ? CheckIcon : MinusIcon;
              return (
                <Reveal key={label} delay={i * 80} className="h-full">
                  <div
                    className={`h-full rounded-[16px] border px-5 py-5 ${
                      yours
                        ? "border-[#BFE3DF] bg-[#F1FAF9]"
                        : "border-[#E3ECEC] bg-white/60"
                    }`}
                  >
                    <h3
                      className={`flex items-center gap-2.5 text-[15.5px] font-bold leading-6 ${
                        yours ? "text-[#0A6B66]" : "text-[#51696B]"
                      }`}
                    >
                      <HeadIcon className="size-[18px] shrink-0" />
                      {label}
                    </h3>
                    <ul className="mt-2.5 space-y-2">
                      {points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[22px] text-[#0C2E30]"
                        >
                          <PointIcon
                            className={`mt-[3px] size-3.5 shrink-0 ${
                              yours ? "text-[#0A6B66]" : "text-[#8AA1A2]"
                            }`}
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="relative mx-auto aspect-[528/423] w-full max-w-[528px] overflow-hidden rounded-[20px]">
            <Image
              src="/images/geo-guide/access-control-laptop.webp"
              alt="Person in a denim jacket typing on a laptop on their lap"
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
