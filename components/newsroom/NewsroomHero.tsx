import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#07282C]"
    >
      <path
        d="M3.75 9h10.5m0 0-4.25-4.25M14.25 9l-4.25 4.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hero — NEWSROOM (Newsroom. Official news, dated and sourced.) */
export default function NewsroomHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#062428] text-white lg:rounded-b-[48px]">
      <Image
        src="/images/newsroom/1.png"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-30"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#062428]/65"
        style={{
          backgroundImage:
            "radial-gradient(circle at 74% 50%, rgba(0, 200, 184, 0.14) 0%, rgba(6, 36, 40, 0.25) 60%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-14 sm:py-16 lg:pb-[86px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,620fr)_minmax(0,480fr)] lg:gap-10 min-[1400px]:gap-[64px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-3.5 w-[2.5px] rounded-full bg-[#00C8B8]"
              />
              <p className="text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.2em] text-[#00C8B8] min-[1400px]:text-[12.5px]">
                Company
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-3.5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(46px,4.2vw,62px)] lg:leading-[1.06] min-[1400px]:text-[64px] min-[1400px]:leading-[68px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">Newsroom.</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                Official news, dated
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                and sourced.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 max-w-[545px] text-[14px] leading-[22px] text-[#CBE3E4] sm:text-[15.5px] sm:leading-[25px]"
              style={{ animationDelay: "180ms" }}
            >
              Announcements and statements from ZoiQuest, each with a clear
              release date, an owner and a visible correction history. We
              publish only what&apos;s been approved, never plans dressed up as
              news.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#latest-news"
                className="inline-flex h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[22px] text-[13.5px] font-bold leading-[18px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Latest news</span>
                <ArrowRightIcon />
              </Link>

              <Link
                href="#press-contact"
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full border border-white/20 bg-[#0A2E33]/75 px-[22px] text-[13.5px] font-bold leading-[18px] text-white transition-colors hover:bg-[#0A2E33]"
              >
                <span>Press contact</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="relative aspect-[10/10] w-full overflow-hidden rounded-[22px]">
              <Image
                src="/images/newsroom/2.png"
                alt="Operations specialist working at a control console with telemetry and monitor displays"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
