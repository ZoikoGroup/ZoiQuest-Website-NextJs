import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const GATES = [
  {
    num: "1",
    icon: "/images/explore-commerce-demand/icons/gate-source.svg",
    title: "Source",
    text: (
      <>
        Which family, and what
        <br className="hidden min-[1400px]:inline" /> rights apply.
      </>
    ),
  },
  {
    num: "2",
    icon: "/images/explore-commerce-demand/icons/gate-identity.svg",
    title: "Identity",
    text: (
      <>
        The exact product and
        <br className="hidden min-[1400px]:inline" /> variant.
      </>
    ),
  },
  {
    num: "3",
    icon: "/images/explore-commerce-demand/icons/gate-time.svg",
    title: "Time",
    text: "A shared, stated window.",
  },
  {
    num: "4",
    icon: "/images/explore-commerce-demand/icons/gate-units.svg",
    title: "Units",
    text: (
      <>
        The same measure on both
        <br className="hidden min-[1400px]:inline" /> sides.
      </>
    ),
  },
  {
    num: "5",
    icon: "/images/explore-commerce-demand/icons/gate-reviewer.svg",
    title: "Reviewer",
    text: (
      <>
        A person checks before
        <br className="hidden min-[1400px]:inline" /> action.
      </>
    ),
  },
];

/** Section 06 — METHOD GATES (Five gates before any conclusion) */
export default function MethodGates() {
  return (
    <section id="methodology" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Methodology
            </p>
            <SplitText
              as="h2"
              text="Five gates before any conclusion"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[770px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              A conclusion is allowed only when every gate passes. A method
              outline, not a live
              <br className="hidden lg:inline" /> process.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {GATES.map((gate, i) => (
            <Reveal key={gate.num} delay={i * 65} className="relative h-full">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[17px] top-1/2 hidden h-[2px] w-[18px] -translate-y-1/2 bg-[#00C8B8] lg:block"
                />
              )}
              <li className="relative flex h-full min-h-[195px] flex-col rounded-[20px] border border-[#DCE8E8] bg-white p-[21px]">
                <span className="absolute right-[21px] top-[17px] text-[13px] font-bold leading-[16.57px] text-[#0A766F]">
                  {gate.num}
                </span>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#07282C]">
                  <Image
                    src={gate.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>
                <h3 className="mt-3 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                  {gate.title}
                </h3>
                <p className="mt-3 max-w-[200px] text-[15px] leading-6 text-[#4A5F62]">
                  {gate.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={160}>
          <div className="mt-12 flex flex-col items-start gap-4 rounded-[20px] border border-[#F0D58F] bg-[#FFF6E0] px-7 py-6 sm:flex-row sm:items-center lg:mt-16">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#8F6209]">
              <Image
                src="/images/explore-commerce-demand/icons/gate-warning.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="size-[22px]"
              />
            </span>
            <div className="flex flex-col gap-1">
              <p className="text-[17px] font-bold leading-[21.67px] text-[#5C4207]">
                If any gate fails
              </p>
              <p className="text-[15px] leading-[22.5px] text-[#5C4207]">
                We do not have qualifying observations for this source, market
                and time window. No conclusion can be drawn.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
