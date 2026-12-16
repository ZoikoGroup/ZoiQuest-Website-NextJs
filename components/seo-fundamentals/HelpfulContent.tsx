import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CheckIcon, CircleCheckIcon, CircleXIcon, XIcon } from "./icons";
import { BODY, CONTAINER, CardLines, Eyebrow, H2, Lines } from "./ui";

const DO = [
  ["Answer a real question your readers", "have"],
  ["Share first-hand knowledge or original", "information"],
  ["Write for people, then check it reads", "clearly"],
  ["Keep facts sourced and dates honest"],
];

const AVOID = [
  ['Repeat keywords to hit a "density"'],
  ["Chase a magic word count"],
  ["Copy or lightly reword other pages"],
  ['Promise "secret ranking factors"'],
];

/** Section 03 — HELPFUL CONTENT (Write for people first) */
export default function HelpfulContent() {
  return (
    <section
      id="helpful-content"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[528px_1fr] xl:gap-16`}
      >
        <Reveal className="order-2 xl:order-1">
          <div className="relative mx-auto aspect-[528/422] w-full max-w-[528px] overflow-hidden rounded-[20px]">
            <Image
              src="/images/fundamentals/helpful-content-laptop.webp"
              alt="Laptop on a desk with an email inbox open"
              fill
              sizes="(min-width: 1280px) 528px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="order-1 xl:order-2">
          <Reveal>
            <Eyebrow>03 · Helpful content</Eyebrow>
            <SplitText
              as="h2"
              text="Write for people first"
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Search engines aim to show pages that genuinely help the person searching.",
                  "There's no formula that replaces being useful.",
                ]}
              />
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Reveal className="h-full">
              <div className="h-full rounded-[16px] border border-[#BFE3DF] bg-[#F7FCFB] p-5">
                <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#0C2E30]">
                  <CircleCheckIcon className="size-5 text-[#0A6B66]" />
                  Do
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {DO.map((item) => (
                    <li
                      key={item[0]}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[22px] text-[#0C2E30]"
                    >
                      <CheckIcon className="mt-[3px] size-4 shrink-0 text-[#0A6B66]" />
                      <span>
                        <CardLines lines={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={80} className="h-full">
              <div className="h-full rounded-[16px] border border-[#F2CDBE] bg-[#FFFAF8] p-5">
                <h3 className="flex items-center gap-2 text-[17px] font-bold text-[#8A3B1C]">
                  <CircleXIcon className="size-5 text-[#B5502A]" />
                  Avoid
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {AVOID.map((item) => (
                    <li
                      key={item[0]}
                      className="flex items-start gap-2.5 text-[14.5px] leading-[22px] text-[#0C2E30]"
                    >
                      <XIcon className="mt-[3px] size-4 shrink-0 text-[#B5502A]" />
                      <span>
                        <CardLines lines={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
