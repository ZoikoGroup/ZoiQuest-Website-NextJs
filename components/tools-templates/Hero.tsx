import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SUMMARY_ROWS = [
  { label: "Templates planned", value: "20 in 3 groups" },
  { label: "Online worksheets", value: "In review" },
  { label: "Word, Excel & PDF files", value: "Not yet available" },
  { label: "Report generator", value: "Not offered" },
];

/** Section 01 — HERO (Templates. Workflows and reports you fill in.) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#EAF4F3] lg:rounded-b-[80px]">
      <div
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[130px] lg:pt-[113px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,665fr)_minmax(0,500fr)] lg:gap-10 min-[1400px]:gap-[85px]">
          <div className="flex flex-col items-start">
            <p className="animate-zq-fade-up [font-family:var(--font-onest-tpl),Onest,sans-serif] text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#00C8B8]">
              Guides &amp; practical tools
            </p>

            <h1
              className="animate-zq-fade-up mt-[19px] text-[42px] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#1E1E1E] sm:text-6xl lg:text-[clamp(52px,4.8vw,68px)] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px] min-[1400px]:tracking-[-2.52px]"
              style={{ animationDelay: "90ms" }}
            >
              <span>Templates.</span>
              <br />
              <span className="text-[#00C8B8]">
                Workflows and reports you fill in.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-[19px] max-w-[595px] [font-family:var(--font-onest-tpl),Onest,sans-serif] text-[17px] font-normal leading-[1.6] text-[#073D48] sm:text-[18px] min-[1400px]:text-[20px] min-[1400px]:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Ready-made structures for SEO and answer-engine work,
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                research notes and stakeholder reports. Each one explains its
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                purpose, fields and limits. You fill it in with your own
                evidence.
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                Nothing is generated for you.
              </span>
            </p>

            <div
              className="animate-zq-fade-up mt-[32px] flex flex-wrap items-center gap-[14px]"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#templates"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[25px] [font-family:var(--font-onest-tpl),Onest,sans-serif] text-[16px] font-semibold leading-[25.6px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Browse templates</span>
                <Image
                  src="/images/tools-templates/icons/hero-arrow.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#what-a-template-is"
                className="inline-flex h-14 items-center justify-center rounded-full border border-[#07282C] bg-white/[0.12] px-[25px] [font-family:var(--font-onest-tpl),Onest,sans-serif] text-[16px] font-semibold leading-[25.6px] text-[#0A3A40] backdrop-blur-[4px] transition-colors hover:bg-white/40"
              >
                <span>How templates work</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up w-full rounded-[20px] bg-white p-[28px] shadow-[0_24px_80px_rgba(7,40,44,0.10)]"
            style={{ animationDelay: "160ms" }}
          >
            <div className="flex items-center justify-between gap-3 pb-2.5">
              <h2 className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                Template library
              </h2>
              <span className="inline-flex h-[26px] shrink-0 items-center rounded-full bg-[#FFF4D6] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#7A5A00]">
                Being prepared
              </span>
            </div>

            <div className="mt-1 divide-y divide-[#E3ECEC]">
              {SUMMARY_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-3 text-[15px] leading-[20.49px]"
                >
                  <span className="font-normal text-[#51696B]">{row.label}</span>
                  <span className="font-bold text-[#0C2E30]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
