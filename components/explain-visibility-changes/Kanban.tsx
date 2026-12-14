"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const COLUMNS: Array<{
  icon: string;
  title: string;
  items: Array<{ key: string; label: ReactNode }>;
}> = [
  {
    icon: "/images/explain-visibility-changes/icons/kanban-organic.svg",
    title: "Organic",
    items: [
      { key: "Which pages moved?", label: "Which pages moved?" },
      { key: "Which queries moved?", label: "Which queries moved?" },
      { key: "Was crawling affected?", label: "Was crawling affected?" },
      { key: "Did demand shift?", label: "Did demand shift?" },
    ],
  },
  {
    icon: "/images/explain-visibility-changes/icons/kanban-results.svg",
    title: "Results page",
    items: [
      { key: "Did features change?", label: "Did features change?" },
      { key: "Who else appeared?", label: "Who else appeared?" },
      { key: "Is the query intent new?", label: "Is the query intent new?" },
    ],
  },
  {
    icon: "/images/explain-visibility-changes/icons/kanban-ai.svg",
    title: "AI answers",
    items: [
      { key: "Same prompt panel?", label: "Same prompt panel?" },
      { key: "Same provider and period?", label: "Same provider and period?" },
      { key: "Mention or citation?", label: "Mention or citation?" },
    ],
  },
  {
    icon: "/images/explain-visibility-changes/icons/kanban-referrals.svg",
    title: "Referrals",
    items: [
      {
        key: "Is the source still sending?",
        label: "Is the source still sending?",
      },
      { key: "Was tracking changed?", label: "Was tracking changed?" },
      {
        key: "Is rights coverage the same?",
        label: (
          <>
            Is rights coverage the
            <br className="hidden sm:inline" /> same?
          </>
        ),
      },
    ],
  },
];

/** Section 10 — KANBAN (Human next steps, by signal) */
export default function Kanban() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.86px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Investigation checklist
              </p>
              <SplitText
                as="h2"
                lines={["Human next steps, by", "signal"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                A starting list for a person to work through. It is not a
                <br className="hidden md:inline" /> guaranteed fix.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="relative mt-12 h-[220px] w-full overflow-hidden rounded-[28px] sm:h-[280px] lg:mt-16"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #0F5058 0%, #07282C 100%)",
            }}
          >
            <Image
              src="/images/explain-visibility-changes/kanban-person-notes.png"
              alt="Person working through notes at a desk"
              fill
              sizes="(max-width: 1440px) 100vw, 1240px"
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 flex h-[47px] w-[264px] items-center rounded-[16px] bg-white px-[18px] py-4 shadow-[0_12px_30px_rgba(7,40,44,0.16)] sm:w-[300px]">
              <span className="text-[12px] font-semibold leading-[15.3px] text-[#4A5F62]">
                A person works the list
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {COLUMNS.map((col, idx) => (
            <Reveal key={col.title} delay={idx * 70}>
              <div className="flex flex-col gap-3 rounded-[22px] border border-[#DCE8E8] bg-white px-5 py-[22px]">
                <div className="flex items-center gap-3 border-b-2 border-[#07282C] pb-[14px]">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={col.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {col.title}
                  </h3>
                </div>

                {col.items.map((item) => {
                  const key = `${col.title}:${item.key}`;
                  const isChecked = !!checked[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggle(key)}
                      className="flex w-full cursor-pointer items-start gap-3 rounded-[12px] border border-[#DCE8E8] bg-[#F4F8F8] p-[14px] text-left transition-colors hover:border-[#9FB6B8]"
                    >
                      <span
                        className={`mt-[1px] flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border-2 border-[#10535A] transition-colors ${
                          isChecked ? "bg-[#10535A]" : "bg-transparent"
                        }`}
                      >
                        {isChecked && (
                          <svg
                            width="11"
                            height="9"
                            viewBox="0 0 11 9"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M1.5 4.5L4.2 7.2L9.5 1.8"
                              stroke="#FFFFFF"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                      <span className="text-[15px] leading-[21px] text-[#07282C]">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
