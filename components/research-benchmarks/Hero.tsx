import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/research-benchmarks/";
const ICON = "/images/research-benchmarks/icons/";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#062A2E] text-white lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 78% 38%, rgba(11, 90, 101, 1) 0%, rgba(7, 66, 74, 1) 45%, rgba(6, 42, 46, 1) 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.16]">
        <Image
          src={`${IMG}hero-research.webp`}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      <div
        className={`relative z-10 ${CONTAINER} py-16 sm:py-20 lg:py-[114px]`}
      >
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-[1fr_560px]">
          <div className="flex max-w-[640px] flex-col items-start gap-6">
            <div className="animate-zq-fade-up flex items-center gap-3.5">
              <span className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]" />
              <span className="text-[15px] font-bold uppercase tracking-[0.22em] text-[#00C8B8]">
                Research &amp; insights
              </span>
            </div>

            <h1
              className="animate-zq-fade-up text-[40px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px]"
              style={{ animationDelay: "100ms" }}
            >
              Research
              <br />
              benchmarks.
              <span className="block text-[#00C8B8]">
                Methods first, then
                <br />
                findings.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[620px] text-base leading-[1.6] text-white/85 sm:text-lg"
              style={{ animationDelay: "200ms" }}
            >
              Studies on search and AI visibility, published only with their
              full method: the question, who was sampled, the denominator, the
              time window, the limits and the uncertainty. No unexplained
              rankings.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-4 pt-2"
              style={{ animationDelay: "300ms" }}
            >
              <Link
                href="#research-agenda"
                className="inline-flex h-[56px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-7 text-[15px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>See the research agenda</span>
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
                href="#how-published"
                className="inline-flex h-[56px] items-center rounded-full border border-white/35 bg-white/7 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white/15"
              >
                How we publish
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up w-full rounded-[20px] border border-white/16 bg-white/5 p-5 shadow-[0_30px_70px_rgba(0,0,0,0.35)]"
            style={{ animationDelay: "260ms" }}
          >
            <div className="relative aspect-[520/368] w-full overflow-hidden rounded-[12px]">
              <Image
                src={`${IMG}hero-research.webp`}
                alt="Analyst examining search and AI research data tables"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 520px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
