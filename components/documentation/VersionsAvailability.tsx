import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/documentation/";

export default function VersionsAvailability() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="mx-auto max-w-[1240px] rounded-[28px] border border-[#E3ECEC] bg-[#F4F8F8] p-8 sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_516px] lg:gap-14">
          <div className="flex flex-col items-start">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Versions &amp; availability
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Guides match the version you're using"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] leading-[1.6] text-[#51696B]">
                Each guide carries its product version and last review date, so
                you know what it applies to. If a feature varies by plan or
                region, the guide states that up front — not buried in a
                footnote.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-7 w-full max-w-[400px]">
              <label
                htmlFor="product-version-select"
                className="mb-2 block text-[13px] font-bold uppercase tracking-[0.06em] text-[#51696B]"
              >
                Product version
              </label>
              <div className="relative">
                <select
                  id="product-version-select"
                  disabled
                  defaultValue="none"
                  className="h-[50px] w-full cursor-not-allowed appearance-none rounded-[12px] border border-[#D4E2E2] bg-white/80 px-4 pr-10 text-[15px] font-medium text-[#51696B] focus:outline-none"
                >
                  <option value="none">No released versions listed yet</option>
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#51696B]"
                >
                  ▾
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-[20px] border border-[#DFECEC] bg-white">
              <Image
                src={`${IMG}versions-availability.webp`}
                alt="Versioned ZoiQuest documentation checked against the active release"
                width={516}
                height={387}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
