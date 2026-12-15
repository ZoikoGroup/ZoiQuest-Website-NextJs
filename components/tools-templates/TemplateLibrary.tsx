"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

type GroupId = "SEO" | "AEO" | "Reporting";

type TemplateItem = {
  code: string;
  titleText: string;
  titleNode: ReactNode;
  role: string;
  status: string;
  format: "Online worksheet" | "Not yet available";
};

type TemplateGroup = {
  id: GroupId;
  title: string;
  countLabel: string;
  image: string;
  icon: string;
  items: TemplateItem[];
};

const GROUPS: TemplateGroup[] = [
  {
    id: "SEO",
    title: "SEO templates",
    countLabel: "8 templates",
    image: "/images/tools-templates/cat-seo.webp",
    icon: "/images/tools-templates/icons/cat-seo.svg",
    items: [
      {
        code: "SEO01",
        titleText: "Content brief",
        titleNode: "Content brief",
        role: "Editorial lead",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "SEO02",
        titleText: "Technical discovery worksheet",
        titleNode: (
          <>
            Technical discovery
            <br />
            worksheet
          </>
        ),
        role: "SEO specialist",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "SEO03",
        titleText: "Indexability investigation",
        titleNode: (
          <>
            Indexability
            <br />
            investigation
          </>
        ),
        role: "Technical SEO",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "SEO04",
        titleText: "Content refresh plan",
        titleNode: "Content refresh plan",
        role: "Content editor",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "SEO05",
        titleText: "Internal link audit",
        titleNode: "Internal link audit",
        role: "Information architect",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "SEO06",
        titleText: "Structured data review",
        titleNode: "Structured data review",
        role: "Developer",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "SEO07",
        titleText: "Migration risk register",
        titleNode: "Migration risk register",
        role: "Delivery lead",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "SEO08",
        titleText: "Search performance readout",
        titleNode: (
          <>
            Search performance
            <br />
            readout
          </>
        ),
        role: "Analyst",
        status: "In review",
        format: "Online worksheet",
      },
    ],
  },
  {
    id: "AEO",
    title: "AEO templates",
    countLabel: "6 templates",
    image: "/images/tools-templates/cat-aeo.webp",
    icon: "/images/tools-templates/icons/cat-aeo.svg",
    items: [
      {
        code: "AEO01",
        titleText: "Question-and-answer brief",
        titleNode: (
          <>
            Question-and-answer
            <br />
            brief
          </>
        ),
        role: "Content editor",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "AEO02",
        titleText: "Answer observation log",
        titleNode: "Answer observation log",
        role: "Research analyst",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "AEO03",
        titleText: "Citation provenance worksheet",
        titleNode: (
          <>
            Citation provenance
            <br />
            worksheet
          </>
        ),
        role: "Research lead",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "AEO04",
        titleText: "Entity factsheet",
        titleNode: "Entity factsheet",
        role: "Brand steward",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "AEO05",
        titleText: "FAQ quality review",
        titleNode: "FAQ quality review",
        role: "Editor",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "AEO06",
        titleText: "Answer-change experiment",
        titleNode: (
          <>
            Answer-change
            <br />
            experiment
          </>
        ),
        role: "Research analyst",
        status: "In review",
        format: "Online worksheet",
      },
    ],
  },
  {
    id: "Reporting",
    title: "Reporting templates",
    countLabel: "6 templates",
    image: "/images/tools-templates/cat-rep.webp",
    icon: "/images/tools-templates/icons/cat-rep.svg",
    items: [
      {
        code: "REP01",
        titleText: "Weekly visibility summary",
        titleNode: (
          <>
            Weekly visibility
            <br />
            summary
          </>
        ),
        role: "Operations",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "REP02",
        titleText: "Monthly executive report",
        titleNode: (
          <>
            Monthly executive
            <br />
            report
          </>
        ),
        role: "Executive lead",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "REP03",
        titleText: "Research methodology sheet",
        titleNode: (
          <>
            Research methodology
            <br />
            sheet
          </>
        ),
        role: "Research lead",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "REP04",
        titleText: "Evidence and decision log",
        titleNode: (
          <>
            Evidence and decision
            <br />
            log
          </>
        ),
        role: "Governance",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "REP05",
        titleText: "Stakeholder action tracker",
        titleNode: (
          <>
            Stakeholder action
            <br />
            tracker
          </>
        ),
        role: "Program manager",
        status: "In review",
        format: "Online worksheet",
      },
      {
        code: "REP06",
        titleText: "Agency/client handoff",
        titleNode: "Agency/client handoff",
        role: "Account owner",
        status: "In review",
        format: "Online worksheet",
      },
    ],
  },
];

const ALL_ROLES = Array.from(
  new Set(GROUPS.flatMap((g) => g.items.map((item) => item.role)))
);

/** Section 03 — Template library (Twenty templates, three groups) */
export default function TemplateLibrary() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"ALL" | GroupId>("ALL");
  const [role, setRole] = useState("ALL");
  const [format, setFormat] = useState("online");

  const { filteredGroups, visibleCount } = useMemo(() => {
    const q = search.trim().toLowerCase();
    const groups = GROUPS.filter(
      (g) => category === "ALL" || g.id === category
    ).map((g) => ({
      ...g,
      items: g.items.filter((item) => {
        if (format === "offline") return false;
        if (role !== "ALL" && item.role !== role) return false;
        if (
          q &&
          !`${item.code} ${item.titleText} ${item.role}`
            .toLowerCase()
            .includes(q)
        ) {
          return false;
        }
        return true;
      }),
    }));
    const count = groups.reduce((acc, g) => acc + g.items.length, 0);
    return { filteredGroups: groups, visibleCount: count };
  }, [search, category, role, format]);

  return (
    <section
      id="templates"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Template library
              </p>

              <SplitText
                as="h2"
                lines={["Twenty templates, three", "groups"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[16px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
              <span className="xl:whitespace-nowrap">
                Each one shows its status. Download buttons appear only for
                files
              </span>
              <br className="hidden xl:inline" /> that exist and have been
              checked.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-[minmax(0,482fr)_minmax(0,241fr)_minmax(0,241fr)_minmax(0,241fr)]">
          <div>
            <label
              htmlFor="tpl-search"
              className="block text-[14px] font-bold leading-[19.12px] text-[#0C2E30]"
            >
              Search templates
            </label>
            <div className="mt-1.5 flex h-[50px] items-center gap-2.5 rounded-[12px] border border-[#C9D9D9] bg-white px-[15px]">
              <Image
                src="/images/tools-templates/icons/search-icon.svg"
                alt=""
                width={18}
                height={18}
                unoptimized
                className="size-[18px] shrink-0"
              />
              <input
                id="tpl-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="e.g. content brief"
                className="w-full bg-transparent text-[15px] leading-[20.49px] text-[#0C2E30] placeholder:text-[#7F9496] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="tpl-category"
              className="block text-[14px] font-bold leading-[19.12px] text-[#0C2E30]"
            >
              Category
            </label>
            <select
              id="tpl-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as "ALL" | GroupId)}
              className="mt-1.5 h-[48px] w-full cursor-pointer appearance-none rounded-[12px] border border-[#C9D9D9] bg-white px-[18px] text-[15px] leading-[15px] text-black focus:border-[#0A6B66] focus:outline-none"
            >
              <option value="ALL">All (20)</option>
              <option value="SEO">SEO templates (8)</option>
              <option value="AEO">AEO templates (6)</option>
              <option value="Reporting">Reporting templates (6)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="tpl-role"
              className="block text-[14px] font-bold leading-[19.12px] text-[#0C2E30]"
            >
              Role
            </label>
            <select
              id="tpl-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1.5 h-[48px] w-full cursor-pointer appearance-none rounded-[12px] border border-[#C9D9D9] bg-white px-[18px] text-[15px] leading-[15px] text-black focus:border-[#0A6B66] focus:outline-none"
            >
              <option value="ALL">Any role</option>
              {ALL_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="tpl-format"
              className="block text-[14px] font-bold leading-[19.12px] text-[#0C2E30]"
            >
              Format
            </label>
            <select
              id="tpl-format"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="mt-1.5 h-[48px] w-full cursor-pointer appearance-none rounded-[12px] border border-[#C9D9D9] bg-white px-[18px] text-[15px] leading-[15px] text-[#51696B] focus:border-[#0A6B66] focus:outline-none"
            >
              <option value="online">Online worksheet only</option>
              <option value="offline">Downloadable files (not ready)</option>
            </select>
          </div>
        </div>

        <p className="mt-16 text-[14px] leading-[19.12px] text-[#51696B]">
          Showing {visibleCount} template{visibleCount === 1 ? "" : "s"} &middot;{" "}
          {format === "offline"
            ? "offline files are not yet available"
            : "all online worksheets are in review"}
        </p>

        <div className="mt-16 grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
          {filteredGroups.map((group, gIdx) => (
            <Reveal key={group.id} delay={gIdx * 55}>
              <article className="overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[398/224] w-full">
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    sizes="(min-width: 1400px) 400px, (min-width: 1024px) 31vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 pt-2">
                  <div className="flex h-[50px] items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={group.icon}
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="size-5 shrink-0"
                      />
                      <h3 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                        {group.title}
                      </h3>
                    </div>

                    <span className="shrink-0 text-[13px] font-semibold leading-[17.76px] text-[#51696B]">
                      {group.countLabel}
                    </span>
                  </div>

                  {group.items.length === 0 ? (
                    <p className="border-t border-[#E3ECEC] py-6 text-[14px] text-[#51696B]">
                      No templates match the current filter.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#E3ECEC]">
                      {group.items.map((item) => (
                        <div
                          key={item.code}
                          className="flex items-center justify-between gap-3 py-[13px]"
                        >
                          <div className="flex min-w-0 items-center gap-3.5">
                            <span className="w-[56px] shrink-0 text-[13px] font-bold leading-[17.76px] text-[#0A6B66]">
                              {item.code}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[15px] font-bold leading-[20.49px] text-[#0C2E30]">
                                {item.titleNode}
                              </p>
                              <p className="mt-0.5 text-[13px] leading-[17.76px] text-[#51696B]">
                                {item.role}
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex h-[26px] shrink-0 items-center rounded-full bg-[#FFF4D6] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#7A5A00]">
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
