import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FILTERS = [
  { id: "mb-territory", label: "Country or region", value: "All territories" },
  { id: "mb-language", label: "Language", value: "All languages" },
  { id: "mb-category", label: "Category", value: "All categories" },
  { id: "mb-period", label: "Period", value: "Any time" },
];

/** Section 02 — Latest briefings (No briefings yet, and no made-up trends) */
export default function LatestBriefings() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Latest briefings
              </p>

              <SplitText
                as="h2"
                lines={["No briefings yet, and no", "made-up trends"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[16px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
              <span className="xl:whitespace-nowrap">
                Filters open once real briefings are published. We won&apos;t
                fill this space
              </span>
              <br className="hidden xl:inline" /> with sample charts or
              &ldquo;latest&rdquo; cards.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
          {FILTERS.map((f) => (
            <div key={f.id}>
              <label
                htmlFor={f.id}
                className="block text-[14px] font-bold leading-[19.12px] text-[#0C2E30]"
              >
                {f.label}
              </label>
              <select
                id={f.id}
                disabled
                defaultValue={f.value}
                className="mt-1.5 h-[48px] w-full cursor-not-allowed appearance-none rounded-[12px] border border-[#C9D9D9] bg-[#EEF3F3] px-[18px] text-[15px] leading-[15px] text-[#51696B] focus:outline-none"
              >
                <option value={f.value}>{f.value}</option>
              </select>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,818fr)_minmax(0,398fr)]">
          <Reveal className="h-full">
            <div className="flex h-full min-h-[295px] flex-col items-center justify-center rounded-[20px] border border-[#C9D9D9] bg-[#F4F8F8] px-6 py-10 text-center">
              <span className="flex size-14 items-center justify-center rounded-[16px] bg-white">
                <Image
                  src="/images/market-briefings/icons/empty-briefings.svg"
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  className="size-7"
                />
              </span>

              <h3 className="mt-3.5 text-[22px] font-extrabold leading-[30.05px] text-[#0C2E30]">
                No market briefings published yet
              </h3>

              <p className="mt-3.5 max-w-[446px] text-[15px] leading-[24px] text-[#51696B]">
                <span className="xl:whitespace-nowrap">
                  Each briefing is published only after independent research,
                  data-
                </span>
                <br className="hidden xl:inline" /> rights and accuracy reviews.
              </p>

              <Link
                href="#briefing-standard"
                className="mt-4 inline-flex h-[37px] items-center justify-center rounded-full border border-[#BFDCD9] bg-white px-4 text-[14px] font-bold leading-[19.12px] text-[#0A6B66] transition-colors hover:border-[#0A6B66]"
              >
                Read our briefing standard
              </Link>
            </div>
          </Reveal>

          <Reveal delay={70} className="h-full">
            <div className="relative aspect-[398/295] h-full min-h-[240px] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/market-briefings/empty-briefings-photo.webp"
                alt="Independent research review process"
                fill
                sizes="(min-width: 1400px) 398px, (min-width: 1024px) 32vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
