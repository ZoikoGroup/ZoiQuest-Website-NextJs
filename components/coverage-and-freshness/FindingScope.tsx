import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FILTER_FIELDS = [
  { label: "Country", value: "United States" },
  { label: "Language", value: "English (US)" },
  { label: "Surface", value: "Search + AI answers" },
  { label: "Capability", value: "SEO visibility" },
  { label: "Period", value: "01–30 Nov 2026" },
];

/** Section 07 — Finding your scope */
export default function FindingScope() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[588/440] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/coverage-and-freshness/finding-laptop.png"
                alt="Person working on a laptop"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Finding your scope
              </p>
              <SplitText
                as="h2"
                lines={[
                  "Choose a market, a",
                  "language, a source and a",
                  "period",
                ]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                A concept of the public filter. It narrows a directory of signed
                records. It is not a live control on this page.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FILTER_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="flex min-h-[61px] items-center justify-between gap-3 rounded-[14px] border border-[#DCE8E8] bg-white px-[17px] py-2.5"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-bold uppercase leading-[14.02px] tracking-[0.08em] text-[#0A766F]">
                        {field.label}
                      </span>
                      <span className="text-[16px] font-bold leading-[20.4px] text-[#07282C]">
                        {field.value}
                      </span>
                    </div>
                    <Image
                      src="/images/coverage-and-freshness/icons/select-chevron.svg"
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 opacity-55">
                <span className="inline-flex h-14 items-center justify-center rounded-full bg-[#00C8B8] px-[29px] text-base font-semibold leading-none text-[#07282C]">
                  Apply
                </span>
                <span className="inline-flex h-14 items-center justify-center rounded-full border border-[#DCE8E8] bg-white px-[29px] text-base font-semibold leading-none text-[#07282C]">
                  Reset
                </span>
              </div>

              <p className="mt-5 text-[13px] leading-[19.5px] text-[#4A5F62]">
                Concept only. The live directory appears when coverage records
                are approved.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
