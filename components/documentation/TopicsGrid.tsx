import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/documentation/";
const ICON = "/images/documentation/icons/";

type TopicStatus = "Planned" | "Conceptual" | "Withheld";

const TOPIC_GROUPS: Array<{
  title: string;
  image: string;
  icon: string;
  items: Array<{ name: string; status: TopicStatus }>;
}> = [
  {
    title: "Product basics",
    image: "topic-product-basics.webp",
    icon: "topic-basics.svg",
    items: [
      { name: "Overview & start here", status: "Planned" },
      { name: "Account access & roles", status: "Planned" },
      { name: "Getting started with data", status: "Planned" },
      { name: "Projects & workspaces", status: "Planned" },
    ],
  },
  {
    title: "Insights & data",
    image: "topic-insights-data.webp",
    icon: "topic-insights.svg",
    items: [
      { name: "Search & keyword research", status: "Planned" },
      { name: "AI visibility concepts", status: "Conceptual" },
      { name: "Reports & exports", status: "Planned" },
      { name: "Data freshness & sources", status: "Planned" },
    ],
  },
  {
    title: "Developers",
    image: "topic-developers.webp",
    icon: "topic-developers.svg",
    items: [
      { name: "Authentication & keys", status: "Withheld" },
      { name: "Requests & responses", status: "Withheld" },
      { name: "Pagination, quotas & retries", status: "Withheld" },
      { name: "Webhooks & events", status: "Withheld" },
    ],
  },
  {
    title: "Integration & operations",
    image: "topic-integration-ops.webp",
    icon: "topic-ops.svg",
    items: [
      { name: "Integration setup", status: "Planned" },
      { name: "MCP & SDK setup", status: "Withheld" },
      { name: "Common errors", status: "Planned" },
      { name: "Upgrades & deprecation", status: "Planned" },
    ],
  },
];

const LEGEND = [
  {
    label: "Planned",
    detail: "a guide being written for a feature that's expected",
    badgeClass: "bg-[#FFF8E1] text-[#7A5A00] border-[#F0DCA0]",
  },
  {
    label: "Conceptual",
    detail: "explains ideas only, not product steps",
    badgeClass: "bg-[#EFF5F5] text-[#51696B] border-[#D8E5E5]",
  },
  {
    label: "Withheld",
    detail: "waiting on a verified release",
    badgeClass: "bg-[#EFF5F5] text-[#51696B] border-[#D8E5E5]",
  },
] as const;

export default function TopicsGrid() {
  return (
    <section id="topics" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[740px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">/ Topics</p>
          </Reveal>
          <SplitText
            as="h2"
            text="Sixteen planned topics, in four groups"
            className={`mt-3 ${H2}`}
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#51696B]">
              This is our editorial plan, not a feature list. Each topic shows
              its status, and a topic without verified evidence stays
              conceptual or hidden from search.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TOPIC_GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={0.05 * i}>
              <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E3ECEC] bg-[#F8FBFB]">
                <div className="relative h-[165px] w-full overflow-hidden bg-[#E9F1F1]">
                  <Image
                    src={`${IMG}${group.image}`}
                    alt={group.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E2F7F4]">
                      <Image
                        src={`${ICON}${group.icon}`}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-[20px] font-bold leading-[1.3] text-[#0C2E30]">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="mt-5 divide-y divide-[#E3ECEC] border-t border-[#E3ECEC]">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <span className="text-[15px] font-medium text-[#0C2E30]">
                          {item.name}
                        </span>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${
                            item.status === "Planned"
                              ? "border-[#F0DCA0] bg-[#FFF8E1] text-[#7A5A00]"
                              : "border-[#D8E5E5] bg-[#EFF5F5] text-[#51696B]"
                          }`}
                        >
                          {item.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-[18px] border border-[#E3ECEC] bg-[#F4F8F8] px-6 py-4">
            {LEGEND.map((entry) => (
              <div key={entry.label} className="flex items-center gap-2.5">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${entry.badgeClass}`}
                >
                  {entry.label}
                </span>
                <span className="text-[14px] text-[#51696B]">
                  : {entry.detail}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
