import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ResultTypesLayersIcon() {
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

function LayoutShuffleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 4.75h2.25l6.5 6.5h2.25M11.5 3.25l2 1.5-2 1.5M2.5 11.25h2.25l1.85-1.85M9.4 6.6l1.85-1.85h2.25M11.5 9.75l2 1.5-2 1.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NoSingleResultIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M6.4 6.35a1.65 1.65 0 0 1 3.15.65c0 1.05-1.55 1.25-1.55 2.25M8 11.4h.01"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SERP_BASICS = [
  {
    label: "Many result types can share one page",
    Icon: ResultTypesLayersIcon,
  },
  {
    label: "Layouts change by query, place, device and time",
    Icon: LayoutShuffleIcon,
  },
  {
    label: "No single page is \u201cthe\u201d result for everyone",
    Icon: NoSingleResultIcon,
  },
] as const;

/** Section 02 — WHAT A SERP IS (The page you see after you search) */
export default function SerpAnalysisWhatIsASerp() {
  return (
    <section
      id="what-a-serp-is"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,485fr)_minmax(0,615fr)] lg:gap-12">
          <div className="relative aspect-[485/380] w-full overflow-hidden rounded-[22px] bg-[#EEF3F3] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/serp/2.png"
              alt="Person typing a search query on a laptop next to printed search analytics reports"
              fill
              sizes="(min-width: 1024px) 41vw, 100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / What a SERP is
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              The page you see after you
              <br />
              search
            </h2>

            <p className="mt-3.5 max-w-[540px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              A SERP (search engine results page) is the page a search engine
              shows for a query. It can mix organic links, ads, questions, local
              listings, images and more, and it differs between search engines.
            </p>

            <ul className="mt-7 space-y-3.5">
              {SERP_BASICS.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3">
                  <Icon />
                  <span className="text-[13px] font-medium leading-[18px] text-[#4A6366]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
