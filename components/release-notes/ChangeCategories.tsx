import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/release-notes/icons/";

const GROUPS = [
  {
    icon: `${ICON}cat-new-improved.svg`,
    title: "New & improved",
    items: [
      "New capability",
      "General improvement",
      "Performance adjustment",
      "Regional availability",
    ],
  },
  {
    icon: `${ICON}cat-fixes.svg`,
    title: "Fixes & reliability",
    items: [
      "Resolved defect",
      "Accessibility fix",
      "Reliability recovery",
      "Security update",
    ],
  },
  {
    icon: `${ICON}cat-developers.svg`,
    title: "Developers & data",
    items: [
      "API contract update",
      "SDK or client library release",
      "Data schema change",
      "Integration change",
    ],
  },
  {
    icon: `${ICON}cat-lifecycle.svg`,
    title: "Lifecycle & records",
    items: [
      "Deprecation notice",
      "Removal or end of support",
      "Documentation-only update",
      "Rollback or correction",
    ],
  },
] as const;

export default function ChangeCategories() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / What we&apos;ll report
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Sixteen kinds of change, in four groups"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-[700px] text-[17px] leading-[1.65] text-[#51696B]">
              These are the categories future notes will use. They&apos;re
              labels for planning, not a history of real releases.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={0.05 * i}>
              <article className="flex h-full flex-col gap-3.5 rounded-[20px] border border-[#E3ECEC] bg-white p-[22px]">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={group.icon}
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                  />
                  <h3 className="text-[19px] font-bold text-[#0C2E30]">
                    {group.title}
                  </h3>
                </div>

                <ul className="flex flex-col">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-[#E3ECEC] py-[11px] first:border-t-0 text-[14px] text-[#0C2E30]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
