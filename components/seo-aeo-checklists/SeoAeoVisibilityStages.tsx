import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function CrawledBotIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2v1.5M5.5 6.5V5.25a2.5 2.5 0 0 1 5 0V6.5M3.5 6.5h9v5.25a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5V6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6.25" cy="9.5" r="0.85" fill="currentColor" />
      <circle cx="9.75" cy="9.5" r="0.85" fill="currentColor" />
    </svg>
  );
}

function IndexedLayersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m8 2.5 5.5 3L8 8.5 2.5 5.5 8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m2.5 8.5 5.5 3 5.5-3M2.5 11.25 8 14.25l5.5-3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RankedTrophyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4.5 2.75h7v3.5a3.5 3.5 0 0 1-7 0v-3.5ZM8 9.75v3M5.25 13.5h5.5M4.5 4.25H2.75a1.5 1.5 0 0 0 1.75 1.75M11.5 4.25h1.75A1.5 1.5 0 0 1 11.5 6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CitedQuotesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M3.25 5.5h3.5v3.25c0 1.8-1.1 2.95-2.75 3.25M9.25 5.5h3.5v3.25c0 1.8-1.1 2.95-2.75 3.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="3.25"
        y="4.25"
        width="3.5"
        height="4.25"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="9.25"
        y="4.25"
        width="3.5"
        height="4.25"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

const VISIBILITY_STAGES = [
  {
    step: "01",
    title: "Crawled",
    description: "A bot fetched the page.",
    caveat: "Doesn\u2019t mean it\u2019s stored.",
    image: "/images/seo/6.png",
    imageAlt:
      "Laptop screen displaying a crawler bot icon on a desk with notebooks and stationery",
    Icon: CrawledBotIcon,
  },
  {
    step: "02",
    title: "Indexed",
    description: "The page is stored and eligible to appear.",
    caveat: "Doesn\u2019t mean it shows up high.",
    image: "/images/seo/7.png",
    imageAlt:
      "Cursor pointing toward web domain blocks representing stored and indexable pages",
    Icon: IndexedLayersIcon,
  },
  {
    step: "03",
    title: "Ranked",
    description: "It appears for a query, somewhere in the list.",
    caveat: "Changes by person, place and time.",
    image: "/images/seo/8.png",
    imageAlt: "Hand selecting a search query bar with a magnifying glass icon",
    Icon: RankedTrophyIcon,
  },
  {
    step: "04",
    title: "Cited",
    description: "An AI answer names or links your page.",
    caveat: "Doesn\u2019t mean anyone clicked.",
    image: "/images/seo/9.png",
    imageAlt:
      "Writer reviewing structured source text on a laptop screen at a desk",
    Icon: CitedQuotesIcon,
  },
] as const;

/** Section 09 — DON'T MIX THEM UP (Crawled, indexed, ranked and cited are four different things) */
export default function SeoAeoVisibilityStages() {
  return (
    <section
      id="visibility-stages"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Don&apos;t mix them up
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[36px] lg:text-[38px]">
            Crawled, indexed, ranked and cited
            <br />
            are four different things
          </h2>

          <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Passing one doesn&apos;t mean the next will happen. The checklists
            keep them apart.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {VISIBILITY_STAGES.map(
            ({ step, title, description, caveat, image, imageAlt, Icon }) => (
              <article
                key={step}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF5F5]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold leading-[14px] text-[#7A9193]">
                      {step}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <Icon />
                      <h3 className="text-[15px] font-bold leading-[20px] text-[#07282C]">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-2 text-[12px] leading-[18px] text-[#51696B]">
                      {description}
                    </p>
                  </div>

                  <p className="mt-6 text-[11px] font-semibold leading-[16px] text-[#C26A2D]">
                    {caveat}
                  </p>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
