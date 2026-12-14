import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/release-notes/icons/";

const STATUS_ROWS = [
  { label: "Published releases", value: "None yet" },
  { label: "Version scheme", value: "To be decided" },
  { label: "RSS & email updates", value: "Not available" },
  { label: "Last checked", value: "22/11/2026" },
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
      <div className={`relative z-10 ${CONTAINER} pb-20 pt-16 sm:pt-20 lg:pb-[114px] lg:pt-[86px]`}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_518px] xl:gap-16">
          <div className="flex min-w-0 flex-col items-start gap-6">
            <div className="animate-zq-fade-up flex items-center gap-3">
              <span className="h-[22px] w-1 shrink-0 rounded-[2px] bg-[#00C8B8]" />
              <span className="text-[15px] font-bold uppercase tracking-[0.22em] text-[#00C8B8]">
                Get help
              </span>
            </div>

            <h1
              className="animate-zq-fade-up text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[72px]"
              style={{ animationDelay: "120ms" }}
            >
              Release notes.{" "}
              <span className="text-[#00C8B8]">What changed, and when.</span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[620px] text-lg leading-[1.6] text-[#C9DADB] sm:text-[19px]"
              style={{ animationDelay: "220ms" }}
            >
              A permanent record of verified product changes. Each entry shows
              what changed, which version, who it affects, whether you need to
              act and where to find guidance. It&apos;s published only after the
              change has actually shipped.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-4 pt-2"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="#latest"
                className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>See latest releases</span>
                <Image
                  src={`${ICON}arrow-dark.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#anatomy"
                className="inline-flex h-[54px] items-center rounded-full border border-white/35 bg-white/6 px-[27px] text-[16px] font-bold text-white transition-colors hover:bg-white/14"
              >
                How to read a note
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up w-full max-w-[518px] rounded-[20px] bg-white p-7 shadow-[0_30px_80px_0_rgba(0,0,0,0.35)]"
            style={{ animationDelay: "180ms" }}
          >
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[19px] font-bold text-[#0C2E30]">
                Changelog status
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4D6] px-2.5 py-1.5 text-[12px] font-bold text-[#7A5A00]">
                <Image
                  src={`${ICON}status-landing-only.svg`}
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                />
                <span>Landing only</span>
              </span>
            </div>

            <div className="flex flex-col">
              {STATUS_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 border-t border-[#E3ECEC] py-3"
                >
                  <span className="text-[15px] text-[#51696B]">{row.label}</span>
                  <span className="text-[15px] font-bold text-[#0C2E30]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
