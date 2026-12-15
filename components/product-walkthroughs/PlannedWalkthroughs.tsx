import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/product-walkthroughs/";
const ICON = "/images/product-walkthroughs/icons/";

const GROUPS = [
  {
    title: "Insights",
    image: "plan-insights.webp",
    icon: "plan-insights.svg",
    tasks: [
      {
        code: "W01",
        title: "Understand an SEO visibility overview",
        meta: "Basic · written",
      },
      {
        code: "W02",
        title: "Read an AEO answer observation",
        meta: "Basic · written",
      },
      {
        code: "W03",
        title: "Interpret a GEO discovery snapshot",
        meta: "Intermediate · written",
      },
      {
        code: "W05",
        title: "Compare observations over two periods",
        meta: "Intermediate · written",
      },
      {
        code: "W08",
        title: "Identify a missing citation case",
        meta: "Basic · written",
      },
    ],
  },
  {
    title: "Reports & workflow",
    image: "plan-reports.webp",
    icon: "plan-reports.svg",
    tasks: [
      {
        code: "W06",
        title: "Prepare an executive summary",
        meta: "Basic · written",
      },
      {
        code: "W07",
        title: "Evaluate a source freshness warning",
        meta: "Intermediate · written",
      },
      {
        code: "W09",
        title: "Apply SEO/AEO checklist tasks",
        meta: "Basic · written",
      },
      {
        code: "W10",
        title: "Preview a reporting template",
        meta: "Basic · written",
      },
      {
        code: "W19",
        title: "Find a Learning library entry",
        meta: "Basic · written",
      },
      {
        code: "W20",
        title: "Submit a content correction",
        meta: "Basic · written",
      },
    ],
  },
  {
    title: "Developers",
    image: "plan-developers.webp",
    icon: "plan-developers.svg",
    tasks: [
      {
        code: "W11",
        title: "Understand API authentication scope",
        meta: "Advanced · written",
      },
      {
        code: "W12",
        title: "Review webhook delivery states",
        meta: "Advanced · written",
      },
      {
        code: "W13",
        title: "Understand integration statuses",
        meta: "Intermediate · written",
      },
    ],
  },
  {
    title: "Trust & governance",
    image: "plan-governance.webp",
    icon: "plan-governance.svg",
    tasks: [
      {
        code: "W04",
        title: "Review a source provenance panel",
        meta: "Intermediate · written",
      },
      {
        code: "W14",
        title: "Inspect an AI agent oversight decision",
        meta: "Advanced · written",
      },
      {
        code: "W15",
        title: "Understand audit evidence records",
        meta: "Intermediate · written",
      },
      {
        code: "W16",
        title: "Understand tenant boundaries",
        meta: "Intermediate · written",
      },
      {
        code: "W17",
        title: "Examine data-rights restrictions",
        meta: "Advanced · written",
      },
      {
        code: "W18",
        title: "Compare subprocessor and residency claims",
        meta: "Advanced · written",
      },
    ],
  },
] as const;

export default function PlannedWalkthroughs() {
  return (
    <section id="walkthroughs" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Planned walkthroughs
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Twenty tasks we plan to walk through"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[526px] text-[17px] leading-[1.65] text-[#51696B]">
              A planning list, not a feature list. Each walkthrough is published
              only when the feature it shows is confirmed. Until then it stays a
              clearly labelled concept.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={0.05 * i}>
              <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white">
                <div className="relative h-[261px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${group.image}`}
                    alt={group.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-6 pb-4 pt-2">
                  <div className="flex items-center gap-2.5 pb-2 pt-4">
                    <Image
                      src={`${ICON}${group.icon}`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-[19px] font-bold text-[#0C2E30]">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="divide-y divide-[#E3ECEC]">
                    {group.tasks.map((task) => (
                      <li
                        key={task.code}
                        className="flex items-center gap-3 py-3"
                      >
                        <span className="w-[52px] shrink-0 text-[13px] font-bold text-[#0A6B66]">
                          {task.code}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[15px] font-bold leading-[1.35] text-[#0C2E30]">
                            {task.title}
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#51696B]">
                            {task.meta}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#FFF4D6] px-2.5 py-1 text-[12px] font-bold text-[#7A5A00]">
                          Planned
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
