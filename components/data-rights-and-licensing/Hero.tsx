import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SPECIMEN_CELLS = [
  { label: "Source", value: "Licensed dataset (example)" },
  { label: "Purpose", value: "External distribution" },
  { label: "Territory", value: "Not specified" },
  { label: "Recipient", value: "Third party" },
];

const LIMIT_ITEMS = [
  {
    text: "Permissions vary by source, term, territory, purpose, output and recipient",
    icon: "/images/data-rights-and-licensing/icons/limit-1.svg",
  },
  {
    text: "Proposed explanation, not legal advice",
    icon: "/images/data-rights-and-licensing/icons/limit-2.svg",
  },
];

/** Section 01 — HERO (Data rights & licensing. Usage restrictions and terms.) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#07353C] lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0A3D44]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(7, 40, 44, 0.97) 0%, rgba(7, 40, 44, 0.88) 50%, rgba(7, 40, 44, 0.55) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-14 sm:py-16 lg:pb-[70px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,658fr)_minmax(0,518fr)] lg:gap-8 min-[1400px]:gap-[64px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[12px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[4px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[20.49px] tracking-[0.22em] text-[#00C8B8] min-[1400px]:text-[15px]">
                Governance
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-[16px] text-[36px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(48px,4.8vw,68px)] lg:leading-[1.04] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span>Data rights &amp;</span>
              <br />
              <span>
                licensing. <span className="text-[#00C8B8]">Usage</span>
              </span>
              <br />
              <span className="text-[#00C8B8]">restrictions</span>
              <br />
              <span className="text-[#00C8B8]">and terms.</span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 text-base leading-7 text-[#C9DADB] sm:text-[17px] sm:leading-[28px] lg:text-[clamp(14px,1.24vw,18px)] lg:leading-[1.6] lg:tracking-[-0.015em] min-[1400px]:text-[18.5px] min-[1400px]:leading-[30.4px] min-[1400px]:tracking-[-0.01em]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Understand what data rights permit, and where restrictions may
                apply.
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                What you can do with information depends on its source, the
                purpose,
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                the territory, the output and who receives it. There is no
                blanket
              </span>
              <br className="hidden xl:inline" /> permission.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#rights-categories"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[15px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9] min-[1400px]:text-[16px]"
              >
                <span>Explore rights categories</span>
                <Image
                  src="/images/data-rights-and-licensing/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#ai-model-use"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-white/35 bg-white/[0.06] px-[27px] text-[15px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15 min-[1400px]:text-[16px]"
              >
                <span>How AI use differs</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="rounded-[20px] bg-white p-5 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase leading-[16.39px] tracking-[0.14em] text-[#51696B] min-[1400px]:text-[12px]">
                  Permission check · specimen
                </p>

                <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#F4F8F8] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#51696B]">
                  <Image
                    src="/images/data-rights-and-licensing/icons/unknown-badge.svg"
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                    className="size-3.5"
                  />
                  <span>Unknown</span>
                </span>
              </div>

              <h3 className="mt-4 text-[18px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                Share an export with a partner
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SPECIMEN_CELLS.map((cell) => (
                  <div
                    key={cell.label}
                    className="rounded-[12px] bg-[#F4F8F8] px-3.5 py-3"
                  >
                    <p className="text-[12px] font-semibold leading-[16.39px] text-[#51696B]">
                      {cell.label}
                    </p>
                    <p className="mt-0.5 text-[13.5px] font-bold leading-[19.12px] text-[#0C2E30] min-[1400px]:text-[14px]">
                      {cell.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#FFF4D6] px-3.5 py-3">
                <Image
                  src="/images/data-rights-and-licensing/icons/warn-amber.svg"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  className="mt-0.5 size-4 shrink-0"
                />
                <p className="text-[12.5px] leading-[19.5px] tracking-[-0.015em] text-[#4A3A00] min-[1400px]:text-[13.5px] min-[1400px]:leading-[21px] min-[1400px]:tracking-[-0.01em]">
                  <span className="xl:whitespace-nowrap">
                    <strong className="font-bold">
                      Missing facts mean &ldquo;needs review&rdquo;.
                    </strong>{" "}
                    An incomplete request
                  </span>
                  <br className="hidden xl:inline" /> is never treated as
                  allowed.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="animate-zq-fade-up mt-12 flex flex-col gap-4 rounded-[18px] border border-white/[0.18] bg-white/[0.04] px-6 py-5 lg:mt-[48px] lg:min-h-[68px] lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-6 lg:px-[29px] lg:py-4"
          style={{ animationDelay: "320ms" }}
        >
          <p className="text-[16px] font-bold leading-[21.86px] text-white">
            Rights limits
          </p>

          {LIMIT_ITEMS.map((item) => (
            <div key={item.text} className="flex items-center gap-2.5">
              <Image
                src={item.icon}
                alt=""
                width={18}
                height={18}
                unoptimized
                className="size-[18px] shrink-0"
              />
              <span className="text-[13.5px] leading-[20.49px] text-[#C9DADB] min-[1400px]:text-[15px]">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
