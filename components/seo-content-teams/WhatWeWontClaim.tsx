import Image from "next/image";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const CLAIMS = [
  {
    title: "A live research console that writes & publishes",
    reality: (
      <>
        this page explains intended design — it&apos;s
        <br className="hidden md:inline" /> not a keyword tool, CMS or content
        editor.
      </>
    ),
  },
  {
    title: "Exact volumes, SoV and AI citations",
    reality: (
      <>
        no invented query volumes, share of voice
        <br className="hidden md:inline" /> or citation counts — evidence
        carries its limits.
      </>
    ),
  },
  {
    title: "Guaranteed rankings and AI inclusion",
    reality: (
      <>
        SEO, AEO and GEO are disciplines;
        <br className="hidden md:inline" /> outcomes with third-party systems
        are never
        <br className="hidden md:inline" /> guaranteed.
      </>
    ),
  },
];

/** Section 11 — Honest by default (What we won't claim) */
export default function WhatWeWontClaim() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Honest by default"
          title="What we won't claim"
          intro="Because practitioners can spot an inflated promise in a second."
          titleClassName={H2}
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3">
          {CLAIMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 75} className="h-full">
              <article className="flex h-full flex-col gap-[9.1px] rounded-[18px] border border-[#DCE8E8] bg-white p-[22px]">
                <div className="flex items-start gap-[9px]">
                  <Image
                    src="/images/seo-content-teams/icons/claim-x.svg"
                    alt=""
                    width={15}
                    height={15}
                    unoptimized
                    className="mt-[4px] size-[14.5px] shrink-0"
                  />
                  <h3 className="text-[14.5px] font-semibold leading-[23.2px] text-[#284648]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[14.5px] leading-[23.2px] text-[#284648] lg:text-[13px] lg:leading-[21px] xl:text-[13.5px] xl:leading-[22px] min-[1400px]:text-[14.5px] min-[1400px]:leading-[23.2px]">
                  <span className="font-bold">Reality:</span> {item.reality}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
