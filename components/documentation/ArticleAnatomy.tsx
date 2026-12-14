import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/documentation/icons/";

const PREREQUISITES = [
  "Editor role",
  "A workspace",
  "[SUPPORTED MARKET]",
] as const;

const SPECIMEN_STEPS = [
  <>
    Open <strong className="font-bold text-[#0C2E30]">Projects</strong> and select{" "}
    <strong className="font-bold text-[#0C2E30]">New project</strong>.
  </>,
  <>Name the project and choose a market.</>,
  <>
    Add one topic to track, then select{" "}
    <strong className="font-bold text-[#0C2E30]">Save</strong>.
  </>,
] as const;

const ANATOMY_ITEMS = [
  {
    num: 1,
    title: "Version & review date",
    description:
      "Pinned to the top of every guide so you always see whether it matches your workspace.",
  },
  {
    num: 2,
    title: "One clear goal",
    description:
      "States the concrete outcome before any steps begin, with no hidden assumptions.",
  },
  {
    num: 3,
    title: "Prerequisites",
    description:
      "Lists the exact role, plan, region, or permissions needed before you click anything.",
  },
  {
    num: 4,
    title: "Numbered steps",
    description:
      "Short, single-action steps using exact UI labels you can follow without guesswork.",
  },
  {
    num: 5,
    title: "Result & recovery",
    description:
      "Shows what success looks like, alongside the first check to try if something fails.",
  },
] as const;

export default function ArticleAnatomy() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="max-w-[740px]">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / How a guide is built
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Every guide has the same anatomy"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#51696B]">
              A goal, what you need, numbered steps, what success looks like,
              what to do when it fails, and where to go next.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,686px)_1fr] xl:gap-12">
          <Reveal>
            <div className="rounded-[24px] border border-[#DCE8E8] bg-[#F8FBFB] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3ECEC] pb-4">
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0A6B66]">
                  GUIDE · SPECIMEN
                </span>
                <span className="rounded-full border border-[#D4E2E2] bg-white px-3 py-1 text-[12px] font-semibold text-[#51696B]">
                  Version [X.Y] · reviewed [DATE]
                </span>
              </div>

              <h3 className="mt-6 text-[24px] font-bold leading-[1.25] text-[#0C2E30]">
                Create your first research project
              </h3>

              <div className="mt-4 flex items-center gap-3 rounded-[14px] bg-[#E2F7F4] px-4 py-3 text-[14px] font-semibold text-[#0C2E30]">
                <Image
                  src={`${ICON}goal-target.svg`}
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px] shrink-0"
                  aria-hidden="true"
                />
                <span>Goal: a saved project with one tracked topic.</span>
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#51696B]">
                  YOU&apos;LL NEED
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {PREREQUISITES.map((req) => (
                    <span
                      key={req}
                      className="rounded-full border border-[#D8E5E5] bg-white px-3.5 py-1 text-[13px] font-semibold text-[#0C2E30]"
                    >
                      {req}
                    </span>
                  ))}
                </div>
              </div>

              <ol className="mt-6 space-y-3 border-t border-[#E3ECEC] pt-5">
                {SPECIMEN_STEPS.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#51696B]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#10535A] text-[12px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[16px] border border-[#BFDCD9] bg-white p-4">
                  <div className="flex items-center gap-2 text-[14px] font-bold text-[#0C2E30]">
                    <Image
                      src={`${ICON}success-check.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>You&apos;ll see</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#51696B]">
                    Your project opens with the topic queued for its first
                    check.
                  </p>
                </div>

                <div className="rounded-[16px] border border-[#F0D9B8] bg-white p-4">
                  <div className="flex items-center gap-2 text-[14px] font-bold text-[#0C2E30]">
                    <Image
                      src={`${ICON}failure-warn.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>If it fails</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#51696B]">
                    Confirm you have Editor access in this workspace and check
                    the market list.
                  </p>
                </div>
              </div>

              <p className="mt-6 border-t border-[#E3ECEC] pt-4 text-[12px] italic text-[#51696B]">
                An illustrative layout. The steps describe a proposed flow, not
                verified product behavior.
              </p>
            </div>
          </Reveal>

          <div className="space-y-6 pt-1">
            {ANATOMY_ITEMS.map((item, i) => (
              <Reveal key={item.num} delay={0.05 * i}>
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#10535A] text-[15px] font-bold text-white">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-[18px] font-bold leading-[1.35] text-[#0C2E30]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[1.6] text-[#51696B]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
