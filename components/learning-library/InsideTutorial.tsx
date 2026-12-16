import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const GUARANTEES = [
  {
    text: "Written and checked by a subject expert",
    icon: "/images/learning-library/icons/check-1.svg",
  },
  {
    text: "Fully usable with a keyboard alone",
    icon: "/images/learning-library/icons/check-2.svg",
  },
  {
    text: "A review date on every lesson",
    icon: "/images/learning-library/icons/check-3.svg",
  },
];

const TUTORIAL_STEPS = [
  "Find the visible robots setting.",
  "Inspect the response and headers in the sample files.",
  "Compare index eligibility with the canonical.",
  "Write down what's still unknown.",
];

/** Section 07 — Inside a tutorial (Clear goal, clear steps, honest result) */
export default function InsideTutorial() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[440px_1fr] lg:gap-10 min-[1400px]:grid-cols-[498px_678px] min-[1400px]:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Inside a tutorial
              </p>

              <SplitText
                as="h2"
                lines={["Clear goal, clear steps,", "honest result"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />

              <p className="mt-4 text-[15px] leading-[24px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28.05px]">
                <span className="min-[1400px]:whitespace-nowrap">
                  Every tutorial lists who it&apos;s for, what to read first, the
                  steps and
                </span>
                <br className="hidden min-[1400px]:inline" />{" "}
                <span className="min-[1400px]:whitespace-nowrap">
                  the result you should expect, including what that result
                  doesn&apos;t
                </span>
                <br className="hidden min-[1400px]:inline" /> prove.
              </p>

              <ul className="mt-5 flex flex-col gap-3">
                {GUARANTEES.map((g) => (
                  <li key={g.text} className="flex items-center gap-3">
                    <Image
                      src={g.icon}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                    <span className="text-[15px] leading-[20.49px] text-[#0C2E30]">
                      {g.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-7 aspect-[498/280] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/learning-library/tutorial-preview.webp"
                  alt="Structured technical SEO tutorial workspace"
                  fill
                  sizes="(min-width: 1400px) 498px, (min-width: 1024px) 440px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <article className="rounded-[22px] border border-[#E3ECEC] bg-white p-6 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-[33px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.12em] text-[#51696B]">
                  TUTORIAL · INTERMEDIATE · PREVIEW
                </p>

                <span className="inline-flex h-[26px] items-center rounded-full bg-[#EEF3F3] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#51696B]">
                  Not yet published
                </span>
              </div>

              <h3 className="mt-4 text-[24px] font-extrabold leading-[32.78px] text-[#0C2E30]">
                Robots, noindex and canonical signals
              </h3>

              <div className="mt-4 flex items-start gap-2.5 rounded-[12px] bg-[#E2F7F4] px-4 py-3.5">
                <Image
                  src="/images/learning-library/icons/tutorial-goal.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-0.5 size-[18px] shrink-0"
                />
                <p className="text-[15px] leading-[20.49px] text-[#0C2E30]">
                  <strong className="font-bold">You&apos;ll learn to</strong>{" "}
                  tell crawl rules, index eligibility and canonical signals apart.
                </p>
              </div>

              <div className="mt-5">
                <p className="text-[13px] font-bold uppercase leading-[17.76px] tracking-[0.08em] text-[#51696B]">
                  READ FIRST
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Link
                    href="/seo-fundamentals"
                    className="inline-flex h-8 items-center rounded-full border border-[#C9D9D9] px-3.5 text-[13px] font-semibold leading-[17.76px] text-[#0C2E30] transition-colors hover:border-[#00C8B8] hover:text-[#0A6B66]"
                  >
                    SEO fundamentals guide
                  </Link>
                  <Link
                    href="/seo-fundamentals#crawling-indexing"
                    className="inline-flex h-8 items-center rounded-full border border-[#C9D9D9] px-3.5 text-[13px] font-semibold leading-[17.76px] text-[#0C2E30] transition-colors hover:border-[#00C8B8] hover:text-[#0A6B66]"
                  >
                    Crawling, indexing and ranking
                  </Link>
                </div>
              </div>

              <ol className="mt-5 list-decimal space-y-2 pl-5 text-[15px] leading-[23.25px] text-[#0C2E30]">
                {TUTORIAL_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <div className="mt-5 flex items-start gap-2.5 rounded-[12px] bg-[#FFF4D6] px-4 py-3.5">
                <Image
                  src="/images/learning-library/icons/tutorial-warn.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-0.5 size-[18px] shrink-0"
                />
                <p className="text-[14px] leading-[20.49px] tracking-normal text-[#5C4300]">
                  <span className="min-[1400px]:whitespace-nowrap">
                    <strong className="font-bold">
                      Expected result (specimen):
                    </strong>{" "}
                    &ldquo;Robots allows crawling. That alone doesn&apos;t prove
                  </span>
                  <br className="hidden min-[1400px]:inline" /> the page is
                  indexed.&rdquo;
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
