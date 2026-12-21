import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/research-benchmarks/icons/";

const STAGES = [
  {
    stage: "STAGE 0",
    title: "Method principles",
    description: "What you see today: our standard, with no findings.",
    badge: "Current",
    icon: "stage-0.svg",
    isCurrent: true,
  },
  {
    stage: "STAGE 1",
    title: "Fixed reports",
    description: "Reviewed studies with charts, tables and limits.",
    badge: "Not yet",
    icon: "stage-1.svg",
    isCurrent: false,
  },
  {
    stage: "STAGE 2",
    title: "Browse & compare",
    description: "Filters across published studies.",
    badge: "Not yet",
    icon: "stage-2.svg",
    isCurrent: false,
  },
  {
    stage: "STAGE 3",
    title: "Open data",
    description: "Licensed, de-identified files to download.",
    badge: "Not yet",
    icon: "stage-3.svg",
    isCurrent: false,
  },
  {
    stage: "STAGE 4",
    title: "Custom benchmarks",
    description: "A separate paid product. Not part of this page.",
    badge: "Out of scope",
    icon: "stage-4.svg",
    isCurrent: false,
  },
] as const;

export default function WhatOpensWhen() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
              / What opens when
            </p>
          </Reveal>
          <h2 className={`${H2} mt-3`}>
            <SplitText text="Each stage opens only once it's proven" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
              We start with the method. Reports, filters and data downloads
              follow only after each passes its own checks.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((item, idx) => (
            <Reveal key={item.stage} delay={idx * 60}>
              <li
                className={`flex h-full flex-col justify-between rounded-[16px] border p-6 ${
                  item.isCurrent
                    ? "border-[#10535A] bg-[#10535A] text-white"
                    : "border-[#DCE8E8] bg-[#F4F8F8] text-[#0C2E30]"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={`${ICON}${item.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px] shrink-0"
                      aria-hidden="true"
                    />
                    <span
                      className={`text-xs font-bold tracking-[0.06em] ${
                        item.isCurrent ? "text-[#C5EAEF]" : "text-[#4C6669]"
                      }`}
                    >
                      {item.stage}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-lg font-bold ${
                      item.isCurrent ? "text-white" : "text-[#0C2E30]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-[1.55] ${
                      item.isCurrent ? "text-[#DCE6E7]" : "text-[#4C6669]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="mt-5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                      item.isCurrent
                        ? "bg-[#00C8B8] text-[#07282C]"
                        : "bg-white text-[#4C6669] border border-[#DCE8E8]"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
