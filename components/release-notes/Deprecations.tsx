import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const STAGES = [
  {
    badge: "01 · 09/12/2026",
    badgeColor: "text-[#0A6B66]",
    icon: `${ICON}dep-announced.svg`,
    title: "Announced",
    text: "What's changing, who's affected and the replacement.",
  },
  {
    badge: "02 · 22/11/2026",
    badgeColor: "text-[#7A5A00]",
    icon: `${ICON}dep-deprecated.svg`,
    title: "Deprecated",
    text: "Still works, but no new features or fixes.",
  },
  {
    badge: "03 · 16/11/2026",
    badgeColor: "text-[#8A3A12]",
    icon: `${ICON}dep-removed.svg`,
    title: "Removed",
    text: "No longer available. The note stays in the archive.",
  },
] as const;

export default function Deprecations() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Deprecations
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Plenty of notice before anything goes away"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[1.65] text-[#51696B]">
              Every deprecation follows the same timeline, with dates approved
              before they&apos;re published and a replacement named.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-[418px_1fr] lg:gap-10">
          <Reveal className="min-w-0">
            <div className="relative h-[240px] overflow-hidden rounded-[20px] sm:h-[305px]">
              <Image
                src={`${IMG}deprecations-timeline.webp`}
                alt="Deprecation lifecycle and planned timeline"
                fill
                sizes="(max-width: 1024px) 100vw, 418px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {STAGES.map((stage, i) => (
              <Reveal key={stage.title} delay={0.05 * i}>
                <article className="flex h-full flex-col gap-3 rounded-[16px] border border-[#E3ECEC] bg-white p-[23px]">
                  <span className={`text-[13px] font-bold ${stage.badgeColor}`}>
                    {stage.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    <Image
                      src={stage.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                    />
                    <h3 className="text-[19px] font-bold text-[#0C2E30]">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.5] text-[#51696B]">
                    {stage.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
