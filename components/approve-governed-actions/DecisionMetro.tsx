import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STOPS = [
  {
    icon: "/images/approve-governed-actions/icons/metro-request.svg",
    title: "1. Request",
    description: "A scoped proposal with a stated purpose.",
  },
  {
    icon: "/images/approve-governed-actions/icons/metro-assess.svg",
    title: "2. Assess",
    description: "Policy and rights checked automatically.",
  },
  {
    icon: "/images/approve-governed-actions/icons/metro-review.svg",
    title: "3. Review",
    description: "A permitted person examines the evidence.",
  },
  {
    icon: "/images/approve-governed-actions/icons/metro-decide.svg",
    title: "4. Decide",
    description: "An independent human decision.",
  },
  {
    icon: "/images/approve-governed-actions/icons/metro-verify.svg",
    title: "5. Verify",
    description: "Rechecked at the point of use.",
  },
  {
    icon: "/images/approve-governed-actions/icons/metro-follow-through.svg",
    title: "6. Follow through",
    description: "Only if enabled and still allowed.",
  },
];

/** Section 04 — METRO (Six stops, with a way off at every one) */
export default function DecisionMetro() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[15px]">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / How a decision is made
            </p>
            <SplitText
              as="h2"
              text="Six stops, with a way off at every one"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[760px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
              A conceptual journey. A denial at any stop ends safely, with
              nothing executed.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12 lg:mt-[61px]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[28px] right-[168px] top-[27px] hidden h-[6px] rounded-full bg-[#00C8B8] lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {STOPS.map((stop, idx) => (
              <Reveal key={stop.title} delay={idx * 65}>
                <li className="flex flex-col">
                  <span className="relative z-10 flex size-[60px] shrink-0 items-center justify-center rounded-full border-[6px] border-[#00C8B8] bg-[#062A2E]">
                    <Image
                      src={stop.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-4 text-[17px] font-bold leading-[21.67px] text-white">
                    {stop.title}
                  </h3>
                  <p className="mt-2.5 max-w-[193px] text-[15px] leading-6 text-white/80">
                    {stop.description}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={180}>
          <div className="mt-10 flex items-center gap-4 lg:mt-8 lg:pl-7">
            <span
              aria-hidden="true"
              className="h-[44px] w-[6px] shrink-0 rounded-full bg-[#F6D28A]"
            />
            <div className="inline-flex items-start gap-3 rounded-[16px] border border-dashed border-[#F6D28A] px-[23px] py-4 text-[16px] font-semibold leading-[23.2px] text-[#F6D28A] sm:items-center">
              <Image
                src="/images/approve-governed-actions/icons/metro-warning.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="mt-0.5 size-[22px] shrink-0 sm:mt-0"
              />
              <span>
                Denied, stale or blocked at any stop → safe hold, with nothing
                executed and a clear way to start again
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
