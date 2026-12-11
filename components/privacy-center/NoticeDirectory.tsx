"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const NOTICES: {
  title: string;
  badge: string;
  description: ReactNode;
  rows: { term: string; value: string }[];
  icon: string;
}[] = [
  {
    title: "Privacy notice",
    badge: "In legal review",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          What personal data is collected,
        </span>
        <br className="hidden lg:inline" /> why, and how it&apos;s handled.
      </>
    ),
    rows: [
      { term: "Effective", value: "[DATE]" },
      { term: "Language", value: "English (US)" },
      { term: "Entity · product", value: "[ENTITY] · ZoiQuest" },
    ],
    icon: "/images/privacy-center/icons/notice-1.svg",
  },
  {
    title: "Cookie notice",
    badge: "In legal review",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A separate document covering
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          cookies, similar technologies and
        </span>
        <br className="hidden lg:inline" /> the consent model.
      </>
    ),
    rows: [
      { term: "Effective", value: "[DATE]" },
      { term: "Language", value: "English (US)" },
      { term: "Entity · product", value: "[ENTITY] · Website" },
    ],
    icon: "/images/privacy-center/icons/notice-2.svg",
  },
  {
    title: "Rights guide",
    badge: "Drafting",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          A plain-language guide to the
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          rights that may apply to you, and
        </span>
        <br className="hidden lg:inline" /> how to use them.
      </>
    ),
    rows: [
      { term: "Effective", value: "[DATE]" },
      { term: "Language", value: "English (US)" },
      { term: "Regions", value: "[TO BE MAPPED]" },
    ],
    icon: "/images/privacy-center/icons/notice-3.svg",
  },
];

/** Section 03 — Notice directory (Official notices, each with its scope) */
export default function NoticeDirectory() {
  const [region, setRegion] = useState("global");

  return (
    <section
      id="notice-directory"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[730px] min-[1400px]:max-w-[856px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Notice directory
              </p>

              <SplitText
                as="h2"
                text="Official notices, each with its scope"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[40px] xl:leading-[46px] min-[1400px]:text-[46px] min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[14.5px] leading-[24px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
                <span className="lg:whitespace-nowrap">
                  Every notice shows its effective date, language, legal entity
                  and
                </span>
                <br className="hidden lg:inline" />{" "}
                <span className="lg:whitespace-nowrap">
                  product. Notices for other regions appear once counsel
                  approves them.
                </span>
              </p>
            </div>

            <div className="w-full shrink-0 lg:w-[320px]">
              <label
                htmlFor="pc-region"
                className="block text-[14px] font-bold leading-[19.12px] text-[#0C2E30]"
              >
                Your region
              </label>

              <select
                id="pc-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="mt-2 h-12 w-full rounded-[12px] border border-[#C9D9D9] bg-white px-[18px] text-[15px] leading-none text-[#0C2E30] focus:border-[#00C8B8] focus:outline-none"
              >
                <option value="global">Global (default)</option>
                <option value="eu-uk">EU / UK (pending legal review)</option>
                <option value="us">United States (pending legal review)</option>
              </select>

              <p className="mt-2 text-[12px] leading-[17.76px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[13px]">
                Choosing a region doesn&apos;t change your legal rights.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4 min-[1400px]:gap-[18px]">
          {NOTICES.map((item, index) => (
            <Reveal key={item.title} delay={index * 55}>
              <article className="flex h-full min-h-[347px] flex-col justify-between rounded-[18px] border border-[#E3ECEC] bg-white p-4 min-[1400px]:p-[25px]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4] min-[1400px]:size-12">
                      <Image
                        src={item.icon}
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        className="size-6"
                      />
                    </span>

                    <span className="inline-flex h-[26px] shrink-0 items-center rounded-full bg-[#FFF4D6] px-2.5 text-[11px] font-bold leading-[16.39px] text-[#7A5A00] min-[1400px]:text-[12px]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[11.5px] leading-[18.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.01em]">
                    {item.description}
                  </p>
                </div>

                <div>
                  <dl className="mt-4 flex flex-col gap-1.5 border-t border-[#E3ECEC] pt-3 text-[12px] leading-[17px] min-[1400px]:text-[13px] min-[1400px]:leading-[17.76px]">
                    {item.rows.map((r) => (
                      <div
                        key={r.term}
                        className="flex items-center justify-between gap-2"
                      >
                        <dt className="text-[#51696B]">{r.term}</dt>
                        <dd className="font-bold text-[#0C2E30]">{r.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5 flex items-center gap-2 text-[13px] font-bold leading-[19px] text-[#51696B] min-[1400px]:text-[14px]">
                    <Image
                      src="/images/privacy-center/icons/notice-status.svg"
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      className="size-4 shrink-0"
                    />
                    <span>Available once approved</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={165}>
            <article className="flex h-full min-h-[347px] flex-col justify-between rounded-[18px] bg-[#10535A] p-4 text-white min-[1400px]:p-[24px]">
              <div>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.12] min-[1400px]:size-12">
                  <Image
                    src="/images/privacy-center/icons/notice-4.svg"
                    alt=""
                    width={24}
                    height={24}
                    unoptimized
                    className="size-6"
                  />
                </span>

                <h3 className="mt-3.5 text-[18px] font-bold leading-[24px] text-white min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                  ZoikoVertex privacy
                </h3>

                <p className="mt-3 text-[11.5px] leading-[18.5px] tracking-[-0.015em] text-[#D2E6E6] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21.5px] min-[1400px]:tracking-[-0.01em]">
                  <span className="lg:whitespace-nowrap">
                    ZoikoVertex is a separate product
                  </span>
                  <br className="hidden lg:inline" />{" "}
                  <span className="lg:whitespace-nowrap">
                    with its own notice and request
                  </span>
                  <br className="hidden lg:inline" />{" "}
                  <span className="lg:whitespace-nowrap">
                    process. Nothing here covers it
                  </span>
                  <br className="hidden lg:inline" />{" "}
                  <span className="lg:whitespace-nowrap">
                    unless counsel confirms a shared
                  </span>
                  <br className="hidden lg:inline" /> scope.
                </p>
              </div>

              <p className="mt-5 text-[13px] font-bold leading-[19.12px] text-[#00C8B8] min-[1400px]:text-[14px]">
                Managed separately
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
