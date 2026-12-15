import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function NoPretendScanIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 5.25V3.5a1 1 0 0 1 1-1h1.75M10.75 2.5h1.75a1 1 0 0 1 1 1v1.75M13.5 10.75v1.75a1 1 0 0 1-1 1h-1.75M5.25 13.5H3.5a1 1 0 0 1-1-1v-1.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="7.5"
        cy="7.5"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m9.25 9.25 2 2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NoSingleScoreGaugeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 11.25a5.75 5.75 0 1 1 11 0"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="m8 8.75 2.6-2.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8.75" r="1" fill="currentColor" />
    </svg>
  );
}

function NoGuaranteeBanIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m4.15 4.15 7.7 7.7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CHECKLIST_PRINCIPLES = [
  {
    title: "No pretend scanning",
    description:
      "We don't crawl your site or claim results we haven't observed.",
    Icon: NoPretendScanIcon,
  },
  {
    title: "No single score",
    description:
      "Each item gets its own status. A percentage would mix things that don't add up.",
    Icon: NoSingleScoreGaugeIcon,
  },
  {
    title: "No ranking or citation guarantees",
    description:
      '"Pass" means you checked it, not that Google or an AI will show you.',
    Icon: NoGuaranteeBanIcon,
  },
] as const;

/** Section 02 — WHY CHECKLISTS, NOT SCANS (You do the check. We tell you exactly how.) */
export default function SeoAeoWhyChecklists() {
  return (
    <section
      id="why-checklists"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,485fr)_minmax(0,615fr)] lg:gap-12">
          <div className="relative aspect-[485/535] w-full overflow-hidden rounded-[22px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/seo/2.png"
              alt="Specialist reviewing search and answer engine checklist items on a laptop in an office"
              fill
              sizes="(min-width: 1024px) 41vw, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Why checklists, not scans
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              You do the check. We tell you
              <br />
              exactly how.
            </h2>

            <p className="mt-3.5 max-w-[540px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              A tool that &ldquo;scans&rdquo; your site and hands back a single
              score hides what it actually checked. These checklists show every
              step, so you can see the evidence for yourself.
            </p>

            <div className="mt-7 flex w-full flex-col gap-3.5">
              {CHECKLIST_PRINCIPLES.map(({ title, description, Icon }) => (
                <article
                  key={title}
                  className="flex items-start gap-3.5 rounded-[14px] border border-[#E3ECEC] bg-white p-4 shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
                >
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-[7px] bg-[#EAF5F4]">
                    <Icon />
                  </span>

                  <div>
                    <h3 className="text-[13.5px] font-bold leading-[18px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[12px] leading-[18px] text-[#51696B]">
                      {description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
