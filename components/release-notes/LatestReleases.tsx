import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const FILTERS = [
  { label: "Product", placeholder: "All products" },
  { label: "Change type", placeholder: "All types" },
  { label: "Released", placeholder: "Any time" },
] as const;

export default function LatestReleases() {
  return (
    <section id="latest" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Latest releases
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Newest first, once there's something to show"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[17px] leading-[1.65] text-[#51696B]">
              Filters by product, change type and date will open when real
              releases are published. We don&apos;t fill this list with sample
              entries.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_432px]">
          <Reveal className="flex min-w-0 flex-col gap-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {FILTERS.map((filter) => (
                <div key={filter.label} className="flex flex-col gap-1.5">
                  <span className="text-[14px] font-bold text-[#0C2E30]">
                    {filter.label}
                  </span>
                  <div className="flex h-12 items-center rounded-[12px] border border-[#C9D9D9] bg-[#EEF3F3]/70 px-[18px] text-[15px] text-[#51696B]">
                    {filter.placeholder}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-3.5 rounded-[20px] border border-dashed border-[#C9D9D9] bg-[#F4F8F8] p-8 text-center sm:p-10">
              <div className="flex size-14 items-center justify-center rounded-[16px] bg-white">
                <Image
                  src={`${ICON}empty-releases.svg`}
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                />
              </div>
              <h3 className="text-[22px] font-extrabold text-[#0C2E30]">
                No releases published yet
              </h3>
              <p className="max-w-[460px] text-[15px] leading-[1.6] text-[#51696B]">
                The first entry will appear here once a release has shipped,
                been verified by its owner and had its wording approved.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-1.5">
                <Link
                  href="/documentation"
                  className="inline-flex items-center rounded-full border border-[#BFDCD9] bg-white px-[15px] py-[9px] text-[14px] font-bold text-[#0A6B66] transition-colors hover:bg-[#E2F7F4]"
                >
                  Read the documentation
                </Link>
                <Link
                  href="/help-center"
                  className="inline-flex items-center rounded-full border border-[#BFDCD9] bg-white px-[15px] py-[9px] text-[14px] font-bold text-[#0A6B66] transition-colors hover:bg-[#E2F7F4]"
                >
                  Visit the Help center
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div className="relative h-[280px] overflow-hidden rounded-[20px] sm:h-[340px] lg:h-full">
              <Image
                src={`${IMG}latest-releases.webp`}
                alt="Release changelog verification desk"
                fill
                sizes="(max-width: 1024px) 100vw, 432px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
