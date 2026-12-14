import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

export default function SubprocessorsHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#07353C] lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0A3D44]"
      />

      <Image
        src="/images/sub/1.png"
        alt=""
        fill
        priority
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-30 mix-blend-luminosity"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(7, 40, 44, 0.94) 0%, rgba(7, 40, 44, 0.84) 50%, rgba(7, 40, 44, 0.72) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-14 sm:py-16 lg:pb-[86px] lg:pt-[86px]`}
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
              className="animate-zq-fade-up mt-[16px] text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(48px,4.5vw,66px)] lg:leading-[1.04] min-[1400px]:text-[68px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">Subprocessors &amp;</span>
              <br />
              <span className="xl:whitespace-nowrap">residency.</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                Who processes
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                data, and where.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 text-base leading-7 text-[#C9DADB] sm:text-[17px] sm:leading-[28px] lg:text-[clamp(14.5px,1.26vw,18px)] lg:leading-[1.6] lg:tracking-[-0.01em] min-[1400px]:text-[18.5px] min-[1400px]:leading-[30.4px] min-[1400px]:tracking-[-0.01em]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Understand which providers may support specific processing
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                activities, and what location information is available. Facts
                vary by
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                service, data type and agreement, so this page makes no blanket
              </span>
              <br className="hidden xl:inline" /> guarantees.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#location-description"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[15px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9] min-[1400px]:text-[16px]"
              >
                <span>See how location is described</span>
                <Image
                  src="/images/audit-and-decision/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#supplier-categories"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-white/35 bg-white/[0.06] px-[27px] text-[15px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15 min-[1400px]:text-[16px]"
              >
                <span>Supplier categories</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative"
            style={{ animationDelay: "160ms" }}
          >
            <div className="relative aspect-[518/388] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/images/sub/1.png"
                alt="Team reviewing code and infrastructure architecture"
                fill
                priority
                sizes="(min-width: 1400px) 518px, (min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
