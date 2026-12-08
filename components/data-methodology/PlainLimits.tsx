import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LIMITS = [
  "We cannot guarantee a result, ranking or outcome",
  "We cannot promise coverage of every market or source",
  "We cannot read cause from a ranking change",
  "We cannot treat an AI answer as a stable fact",
  "We cannot predict a provider policy change",
  "We cannot assign an absolute “truth” score",
];

/** Section 16 — What we cannot infer (Limits, said plainly) */
export default function PlainLimits() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / What we cannot infer
            </p>
            <SplitText
              as="h2"
              text="Limits, said plainly"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-[542fr_650fr] lg:gap-12">
          <Reveal>
            <div className="relative aspect-[542/420] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/data-methodology/limits-analyst.png"
                alt="Analyst thinking"
                fill
                sizes="(min-width: 1400px) 542px, (min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <ul className="flex flex-col gap-2.5">
              {LIMITS.map((text) => (
                <li
                  key={text}
                  className="flex min-h-[60px] items-center gap-3 rounded-[16px] border border-[#DCE8E8] bg-white px-[23px] py-4"
                >
                  <Image
                    src="/images/data-methodology/icons/limit-cross.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] shrink-0"
                  />
                  <span className="text-[17px] leading-[21.67px] text-[#07282C]">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
