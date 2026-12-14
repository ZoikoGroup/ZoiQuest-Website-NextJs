import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LIMITATIONS = [
  "One sampled snapshot is an eligible absence only, never a universal claim.",
  "Other devices and times may differ from the sample.",
  "Paid presence without an organic result is reported as exactly that.",
];

/** Section 12 — CONFIDENCE + HANDOFF (Say how sure we are, and why) */
export default function ConfidenceLimitations() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[560fr_592fr] lg:gap-12 xl:gap-[88px]">
          <Reveal>
            <div className="relative aspect-[560/520] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/identify-keyword-gaps/confidence-notebook.png"
                alt="Hands writing notes in a notebook beside a laptop"
                fill
                sizes="(min-width: 1400px) 560px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Confidence &amp; limitations
              </p>
              <SplitText
                as="h2"
                lines={["Say how sure we are, and", "why"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[44px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[568px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                No absolute guarantees. Search and AI systems change, and
                <br className="hidden min-[1400px]:inline" /> every finding is
                tied to when and how it was observed.
              </p>

              <ul className="mt-6 flex flex-col gap-4">
                {LIMITATIONS.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <Image
                      src="/images/identify-keyword-gaps/icons/confidence-check.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="mt-0.5 size-[22px] shrink-0"
                    />
                    <span className="text-[15px] leading-6 text-[#07282C]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/#data-methodology"
                className="group mt-5 inline-flex items-center gap-2 text-[16px] font-semibold leading-[19.2px] text-[#10535A]"
              >
                <span>Read the evidence policy</span>
                <Image
                  src="/images/identify-keyword-gaps/icons/arrow-teal.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
