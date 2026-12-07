import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DO_ITEMS: ReactNode[] = [
  <>
    Research why the difference
    <br className="hidden sm:inline" /> appears
  </>,
  "Validate local search intent",
  <>
    Review content with a market
    <br className="hidden sm:inline" /> owner
  </>,
  <>
    Send claims to a human
    <br className="hidden sm:inline" /> reviewer first
  </>,
];

const DONT_ITEMS: ReactNode[] = [
  <>
    Rank countries against each
    <br className="hidden sm:inline" /> other
  </>,
  "Claim a guaranteed uplift",
  "Act automatically on a gap",
  <>
    Publish a claim with no
    <br className="hidden sm:inline" /> reviewer
  </>,
];

/** Section 10 — DO / DON'T (Use a comparison to ask better questions) */
export default function DoDont() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 xl:gap-[88px]">
          <Reveal>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / What to do with it
              </p>
              <SplitText
                as="h2"
                lines={["Use a comparison to ask", "better questions"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                It points to where to look next. It doesn’t decide for you, and
                <br className="hidden md:inline" /> it never promises uplift.
              </p>

              <div
                className="relative mt-2 h-[220px] w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[280px]"
                style={{
                  backgroundImage:
                    "linear-gradient(155deg, #0F5058 0%, #07282C 100%)",
                }}
              >
                <Image
                  src="/images/compare-countries/do-dont-colleagues.png"
                  alt="Colleagues discussing findings at a table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 576px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-[14px] rounded-[24px] bg-[#E0F4F1] p-6">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/images/compare-countries/icons/do-check.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] shrink-0"
                  />
                  <h3 className="text-[21px] font-bold leading-[27.3px] tracking-[-0.01em] text-[#07282C]">
                    Do
                  </h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {DO_ITEMS.map((text, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[15px] leading-[22.5px] text-[#07282C]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#07282C]/50"
                      />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-[14px] rounded-[24px] border border-[#EFC9CC] bg-[#FBF2F2] p-6">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/images/compare-countries/icons/dont-x.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] shrink-0"
                  />
                  <h3 className="text-[21px] font-bold leading-[27.3px] tracking-[-0.01em] text-[#07282C]">
                    Don’t
                  </h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {DONT_ITEMS.map((text, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[15px] leading-[22.5px] text-[#07282C]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#07282C]/50"
                      />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
