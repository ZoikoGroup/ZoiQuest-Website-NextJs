import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/product-walkthroughs/icons/";

const STATUS_ROWS = [
  { label: "Published walkthroughs", value: "None yet" },
  { label: "Video walkthroughs", value: "Only with captions" },
  { label: "In-app guided tours", value: "Not released" },
  { label: "Try-it sandbox", value: "Not offered" },
] as const;

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[36px] bg-[#07353C] text-white lg:rounded-b-[48px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(7, 40, 44, 0.97) 0%, rgba(7, 40, 44, 0.88) 50%, rgba(7, 40, 44, 0.55) 100%)",
      }}
    >
      <div
        className={`relative z-10 ${CONTAINER} pb-20 pt-16 sm:pt-20 lg:pb-[114px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_518px] xl:gap-16">
          <div className="flex min-w-0 flex-col items-start gap-6">
            <div className="animate-zq-fade-up flex items-center gap-3">
              <span className="h-[22px] w-1 shrink-0 rounded-[2px] bg-[#00C8B8]" />
              <span className="text-[15px] font-bold uppercase tracking-[0.22em] text-[#00C8B8]">
                Guides &amp; practical tools
              </span>
            </div>

            <h1
              className="animate-zq-fade-up text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[72px]"
              style={{ animationDelay: "120ms" }}
            >
              Product walkthroughs.
              <span className="block text-[#00C8B8]">
                See a task, step by step.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[620px] text-lg leading-[1.6] text-[#C9DADB] sm:text-[19px]"
              style={{ animationDelay: "220ms" }}
            >
              Short, task-focused explanations of how ZoiQuest is meant to work,
              using clearly labelled sample data. Every walkthrough says what it
              shows, and what a screenshot or sample chart can&apos;t prove.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-4 pt-2"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="#walkthroughs"
                className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Browse walkthroughs</span>
                <Image
                  src={`${ICON}arrow-dark.svg`}
                  alt=""
                  width={18}
                  height={18}
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="#book-demo"
                className="inline-flex h-[54px] items-center rounded-full border border-white/35 bg-white/6 px-[27px] text-[16px] font-bold text-white transition-colors hover:bg-white/12"
              >
                Book a live demo
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up mx-auto w-full max-w-[518px]"
            style={{ animationDelay: "240ms" }}
          >
            <div className="rounded-[20px] bg-white p-7 text-[#0C2E30] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5">
                <h2 className="text-[19px] font-bold text-[#0C2E30]">
                  Walkthrough status
                </h2>
                <span className="inline-flex items-center rounded-full bg-[#FFF4D6] px-2.5 py-1.5 text-[12px] font-bold text-[#7A5A00]">
                  In preparation
                </span>
              </div>

              <div className="mt-1.5 divide-y divide-[#E3ECEC] border-t border-[#E3ECEC]">
                {STATUS_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <span className="text-[15px] text-[#51696B]">
                      {row.label}
                    </span>
                    <span className="text-right text-[15px] font-bold text-[#0C2E30]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
